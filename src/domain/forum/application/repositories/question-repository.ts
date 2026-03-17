import type { PaginationParams } from "@/core/repositories/pagination-params";
import type { Question } from "../../enterprise/entities/question";

export interface QuestionRepository {
  save(question: Question): Promise<void>;
  delete(question: Question): Promise<void>;
  create(question: Question): Promise<void>;
  findBySlug(slug: string): Promise<Question | null>;
  findById(id: string): Promise<Question | null>;
  findManyRecent(param: PaginationParams): Promise<Question[] | null>;
}
