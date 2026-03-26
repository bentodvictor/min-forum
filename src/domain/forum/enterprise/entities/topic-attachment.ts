import { Entity } from "@/core/entities/entity";
import type { UniqueEntityId } from "@/core/entities/unique-entity-id";

export interface TopicAttachmentProps {
  topicId: UniqueEntityId;
  attachmentId: UniqueEntityId;
}

export class TopicAttachment extends Entity<TopicAttachmentProps> {
  get topicId() {
    return this.props.topicId;
  }

  get attachmentId() {
    return this.props.attachmentId;
  }

  static create(props: TopicAttachmentProps, id?: UniqueEntityId) {
    const attachment = new TopicAttachment(props, id);

    return attachment;
  }
}
