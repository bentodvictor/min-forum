import type { PaginationParams } from "@/core/repositories/pagination-params";
import type { Topic } from "../../enterprise/entities/topic";

export interface TopicRepository {
  save(topic: Topic): Promise<void>;
  delete(topic: Topic): Promise<void>;
  create(topic: Topic): Promise<void>;
  findBySlug(slug: string): Promise<Topic | null>;
  findById(id: string): Promise<Topic | null>;
  findManyRecent(param: PaginationParams): Promise<Topic[] | null>;
}
