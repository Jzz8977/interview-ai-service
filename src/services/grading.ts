import type { Question } from '../types.js';
import { chatStream, chatJson, type ChatMessage } from './llm.js';
import { retrieveRelated, type RetrievedChunk } from './retrieval.js';
import { logger } from '../utils/logger.js';

export interface GradeMeta {
  questionId: string;
  retrievedCount: number;
}

export interface GradeResult {
  isWrong: boolean;
  relatedQuestionIds: string[];
  /** 拼接的完整反馈文本（写入 answers.feedback 用） */
  feedback: string;
}

export interface GradeCallbacks {
  onMeta: (meta: GradeMeta) => void;
  onChunk: (text: string) => void;
  onDone: (result: GradeResult) => void;
  onError: (err: Error) => void;
}

const directionLabel = (d: Question['direction']): string =>
  d === 'frontend' ? '前端' : '后端';

function buildFeedbackPrompt(
  q: Question,
  userAnswer: string,
  chunks: RetrievedChunk[],
): string {
  const retrieved = chunks.map((c) => `- ${c.text}`).join('\n') || '（无）';

  let prompt = `你是一位资深的${directionLabel(q.direction)}面试官，正在面试一位程序员候选人。请对候选人的回答给出友好、专业的反馈。

【题目】
${q.title}

【题目正文】
${q.questionText}

【参考答案】
${q.referenceAnswer}

【相关知识背景】（题库中相关题目的内容，仅供你判断时参考，不要直接复述给候选人）
${retrieved}

【候选人的回答】
${userAnswer}

请按以下结构组织你的反馈（用 Markdown 格式，亲切但专业的语气）：

## 你答得怎么样
（1-2 句话总评，不要给具体分数）

## 答对的地方
（列出候选人回答正确或值得肯定的点）

## 需要改进的地方
（具体指出哪里答错、答漏或表达不准确，要点对点说清楚）

## 知识点讲解
（针对候选人薄弱的部分，做一段简明扼要的知识点讲解）

如果候选人回答完全正确且完整，"需要改进的地方"可以写"暂无明显问题"，"知识点讲解"可以做拓展延伸。
不要输出"分数"、"评分"、"X 分"之类的字眼。`;

  if (q.questionType === 'sql') {
    prompt += `

【特别注意】这是一道 SQL 题。请重点判断候选人的 SQL 语句：
1. 语法是否正确
2. 逻辑是否能得到题目要求的结果
3. 是否处理了边界情况（NULL、空集、重复等）
4. 是否有性能问题或更优写法

不需要实际执行 SQL，根据语句逻辑分析即可。`;
  }
  return prompt;
}

function buildVerdictPrompt(q: Question, userAnswer: string): string {
  return `判断候选人对以下面试题的回答是否存在明显错误或遗漏（必须二选一）。

题目：${q.title}
参考答案：${q.referenceAnswer}
候选人回答：${userAnswer}

判定标准：
- 如果候选人回答覆盖了参考答案的核心要点，且没有明显技术错误 → 算"对"
- 如果遗漏了关键要点，或有明显技术错误 → 算"错"
- 如果回答非常简短（少于 10 个字且不是关键词类题目）→ 算"错"

只输出 JSON，不要任何额外文字：
{"isWrong": true/false, "reason": "简短理由"}`;
}

/**
 * 降级判定：DeepSeek JSON 调用失败时，从反馈全文里找正向关键词。
 * 命中"完全正确/非常好"等 → isWrong=false，否则保守判 true。
 */
function fallbackIsWrong(feedback: string): boolean {
  const positive = ['完全正确', '非常好', '回答正确', '答得很好', '暂无明显问题', '完全覆盖'];
  return !positive.some((k) => feedback.includes(k));
}

/**
 * 评判一道题（PRD 第 7 节完整流程）。
 * 不写数据库——结构化结果通过 onDone 回传，由路由层落库。
 */
export async function gradeAnswer(
  question: Question,
  userAnswer: string,
  cb: GradeCallbacks,
): Promise<void> {
  try {
    // step 3~5：检索
    const { chunks, relatedQuestionIds } = await retrieveRelated(question, userAnswer);
    cb.onMeta({ questionId: question.id, retrievedCount: chunks.length });

    // step 6~8：流式评判
    const feedbackPrompt = buildFeedbackPrompt(question, userAnswer, chunks);
    const messages: ChatMessage[] = [{ role: 'user', content: feedbackPrompt }];
    const feedback = await chatStream(messages, cb.onChunk);

    // step 9：单独非流式调用做"是否答错"二分类
    let isWrong: boolean;
    try {
      const verdict = await chatJson<{ isWrong: boolean; reason: string }>([
        { role: 'user', content: buildVerdictPrompt(question, userAnswer) },
      ]);
      isWrong = Boolean(verdict.isWrong);
    } catch (e) {
      // 降级：JSON 判定失败时用关键词启发式（保守，倾向判错）
      logger.warn('verdict JSON 调用失败，启用关键词降级', (e as Error).message);
      isWrong = fallbackIsWrong(feedback);
    }

    cb.onDone({ isWrong, relatedQuestionIds, feedback });
  } catch (err) {
    cb.onError(err as Error);
  }
}
