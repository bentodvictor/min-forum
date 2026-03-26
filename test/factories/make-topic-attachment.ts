import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import {
  TopicAttachment,
  type TopicAttachmentProps,
} from "@/domain/forum/enterprise/entities/topic-attachment";

// eslint-disable-next-line @typescript-eslint/require-await
export async function makeTopicAttachment(
  override: Partial<TopicAttachmentProps> = {},
  id?: UniqueEntityId,
) {
  const topicAttachment = TopicAttachment.create(
    {
      topicId: new UniqueEntityId(),
      attachmentId: new UniqueEntityId(),
      ...override,
    },
    id,
  );

  return topicAttachment;
}
