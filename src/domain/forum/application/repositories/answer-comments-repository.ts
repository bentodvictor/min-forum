import type { PaginationParams } from "@/core/repositories/pagination-params";
import type { AnswerComment } from "../../enterprise/entities/answer-comment";

export interface AnswerCommentsRepository {
  create(answerComment: AnswerComment): Promise<void>;
  findById(id: string): Promise<AnswerComment | null>;
  delete(topic: AnswerComment): Promise<void>;
  findManyByAnswerId(
    topicId: string,
    param: PaginationParams,
  ): Promise<AnswerComment[]>;
}
