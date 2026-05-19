-- 题目表
CREATE TABLE IF NOT EXISTS questions (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  direction TEXT NOT NULL,
  category TEXT NOT NULL,
  question_type TEXT NOT NULL,
  difficulty TEXT,
  tags TEXT,                   -- JSON 数组字符串
  question_text TEXT NOT NULL,
  reference_answer TEXT NOT NULL,
  source_file TEXT,
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE INDEX IF NOT EXISTS idx_questions_category ON questions(category);
CREATE INDEX IF NOT EXISTS idx_questions_direction ON questions(direction);

-- 面试会话表（用户开始一次抽题就建一条）
CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,         -- uuid
  user_id TEXT NOT NULL,
  category TEXT NOT NULL,
  question_ids TEXT NOT NULL,  -- JSON 数组：抽出来的 10 个题目 id
  created_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);

-- 答题记录表（每答一题写一条）
CREATE TABLE IF NOT EXISTS answers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  question_id TEXT NOT NULL,
  user_answer TEXT NOT NULL,
  is_wrong INTEGER NOT NULL,   -- 0/1，LLM 判断的"是否答错"
  feedback TEXT,               -- LLM 输出的完整反馈文本（错在哪+讲解）
  related_question_ids TEXT,   -- JSON 数组：推荐的相关题目 id
  answered_at INTEGER NOT NULL DEFAULT (unixepoch())
);

CREATE INDEX IF NOT EXISTS idx_answers_user_wrong ON answers(user_id, is_wrong);
CREATE INDEX IF NOT EXISTS idx_answers_session ON answers(session_id);
