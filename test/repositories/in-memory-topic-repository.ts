import type { PaginationParams } from "@/core/repositories/pagination-params";
import type { TopicAttachmentRepository } from "@/domain/forum/application/repositories/topic-attachment-repository";
import type { TopicRepository } from "@/domain/forum/application/repositories/topic-repository";
import type { Topic } from "@/domain/forum/enterprise/entities/topic";

export class InMemoryTopicRepository implements TopicRepository {
  public items: Topic[] = [];
  private topicAttachmentRepository: TopicAttachmentRepository;

  constructor(topicAttachmentRepository: TopicAttachmentRepository) {
    this.topicAttachmentRepository = topicAttachmentRepository;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async findBySlug(slug: string): Promise<Topic | null> {
    const topic = this.items.find((x) => x.slug.value === slug);

    return topic ?? null;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async create(topic: Topic): Promise<void> {
    this.items.push(topic);
  }

  async delete(topic: Topic): Promise<void> {
    const itemIndex = this.items.findIndex((x) => x.id === topic.id);

    this.items.splice(itemIndex, 1);

    await this.topicAttachmentRepository.delete(topic.id.toString());
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async save(topic: Topic): Promise<void> {
    const itemIndex = this.items.findIndex((x) => x.id === topic.id);

    this.items[itemIndex] = topic;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async findById(id: string): Promise<Topic | null> {
    const topic = this.items.find((x) => x.id.toString() === id);

    return topic ?? null;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async findManyRecent({ page }: PaginationParams): Promise<Topic[] | null> {
    const topics = this.items
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice((page - 1) * 20, page * 20);

    return topics;
  }
}
