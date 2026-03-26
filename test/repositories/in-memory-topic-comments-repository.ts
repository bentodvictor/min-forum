import type { PaginationParams } from "@/core/repositories/pagination-params";
import type { TopicCommentsRepository } from "@/domain/forum/application/repositories/topic-comments-repository";
import type { TopicComment } from "@/domain/forum/enterprise/entities/topic-comment";

export class InMemoryTopicCommentsRepository implements TopicCommentsRepository {
  public items: TopicComment[] = [];

  // eslint-disable-next-line @typescript-eslint/require-await
  async create(topicComment: TopicComment): Promise<void> {
    this.items.push(topicComment);
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async delete(topicComment: TopicComment): Promise<void> {
    const itemIndex = this.items.findIndex((x) => x.id === topicComment.id);

    this.items.splice(itemIndex, 1);
  }
  // eslint-disable-next-line @typescript-eslint/require-await
  async findById(id: string): Promise<TopicComment | null> {
    const topicComment = this.items.find((x) => x.id.toString() === id);

    return topicComment ?? null;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async findManyByTopicId(
    topicId: string,
    { page }: PaginationParams,
  ): Promise<TopicComment[]> {
    const topicComments = this.items
      .filter((item) => item.topicId.toString() === topicId)
      .slice((page - 1) * 20, page * 20);

    return topicComments;
  }
}
