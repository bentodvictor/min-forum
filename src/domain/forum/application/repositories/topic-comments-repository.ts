import type { PaginationParams } from "@/core/repositories/pagination-params";
import type { TopicComment } from "../../enterprise/entities/topic-comment";

export interface TopicCommentsRepository {
  create(topicComment: TopicComment): Promise<void>;
  findById(id: string): Promise<TopicComment | null>;
  delete(topic: TopicComment): Promise<void>;
  findManyByTopicId(
    topicId: string,
    param: PaginationParams,
  ): Promise<TopicComment[]>;
}
