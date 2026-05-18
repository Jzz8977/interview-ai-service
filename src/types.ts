export type Direction = 'frontend' | 'backend';
export type QuestionType = 'concept' | 'sql';
export type Difficulty = 'L1' | 'L2' | 'L3' | 'L4' | 'L5';

/** 题库统一格式（data/processed/questions.json 每一项） */
export interface Question {
  id: string;
  title: string;
  direction: Direction;
  category: string;
  questionType: QuestionType;
  difficulty?: Difficulty;
  tags: string[];
  questionText: string;
  referenceAnswer: string;
  sourceFile: string;
}

export type ChunkType = 'title' | 'question' | 'answer';

/** LanceDB 每行（向量索引） */
export interface VectorChunk {
  id: string;
  questionId: string;
  chunkType: ChunkType;
  text: string;
  category: string;
  direction: string;
  vector: number[];
}
