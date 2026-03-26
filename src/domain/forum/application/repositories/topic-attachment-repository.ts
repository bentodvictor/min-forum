import type { TopicAttachment } from "../../enterprise/entities/topic-attachment";

export interface TopicAttachmentRepository {
  findManyByTopicId(topicId: string): Promise<TopicAttachment[]>;
  delete(topicId: string): Promise<void>;
}
