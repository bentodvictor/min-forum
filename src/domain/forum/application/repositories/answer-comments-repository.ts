import type { PaginationParams } from "@/core/repositories/pagination-params";
import type { AnswerComment } from "../../enterprise/entities/answer-comment";

export interface AnswerCommentsRepository {
  create(answerComment: AnswerComment): Promise<void>;
  findById(id: string): Promise<AnswerComment | null>;
  delete(question: AnswerComment): Promise<void>;
  findManyByAnswerId(
    questionId: string,
    param: PaginationParams,
  ): Promise<AnswerComment[]>;
}
