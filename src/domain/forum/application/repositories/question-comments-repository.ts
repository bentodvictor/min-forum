import type { PaginationParams } from "@/core/repositories/pagination-params";
import type { QuestionComment } from "../../enterprise/entities/question-comment";

export interface QuestionCommentsRepository {
  create(questionComment: QuestionComment): Promise<void>;
  findById(id: string): Promise<QuestionComment | null>;
  delete(question: QuestionComment): Promise<void>;
  findManyByQuestionId(
    questionId: string,
    param: PaginationParams,
  ): Promise<QuestionComment[]>;
}
