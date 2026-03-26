import type { TopicAttachmentRepository } from "@/domain/forum/application/repositories/topic-attachment-repository";
import type { TopicAttachment } from "@/domain/forum/enterprise/entities/topic-attachment";

export class InMemoryTopicAttachmentsRepository implements TopicAttachmentRepository {
  public items: TopicAttachment[] = [];

  // eslint-disable-next-line @typescript-eslint/require-await
  async findManyByTopicId(topicId: string): Promise<TopicAttachment[]> {
    const topicAttachments = this.items.filter(
      (item) => item.topicId.toString() === topicId,
    );

    return topicAttachments;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async delete(topicId: string): Promise<void> {
    this.items = this.items.filter(
      (item) => item.topicId.toString() !== topicId,
    );
  }
}
