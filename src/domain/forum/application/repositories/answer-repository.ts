import type { PaginationParams } from "@/core/repositories/pagination-params";
import type { Answer } from "../../enterprise/entities/answer";

export interface AnswerRepository {
  save(answer: Answer): Promise<void>;
  create(answer: Answer): Promise<void>;
  delete(answer: Answer): Promise<void>;
  findById(id: string): Promise<Answer | null>;
  findManyByTopicId(
    topicId: string,
    params: PaginationParams,
  ): Promise<Answer[] | null>;
}
