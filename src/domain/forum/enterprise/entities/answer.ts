import { AggregateRoot } from "@/core/entities/aggregate-root";
import type { UniqueEntityId } from "@/core/entities/unique-entity-id";
import type { Optional } from "@/core/types/optional";
import { AnswerCreatedEvent } from "../events/answer-created-event";
import { AnswerAttachmentList } from "./answer-attachment-list";

export interface AnswerProps {
  content: string;
  authorId: UniqueEntityId;
  topicId: UniqueEntityId;
  createdAt: Date;
  updatedAt?: Date;
  attachments: AnswerAttachmentList;
}

export class Answer extends AggregateRoot<AnswerProps> {
  // Properties
  get content() {
    return this.props.content;
  }

  get authorId() {
    return this.props.authorId;
  }

  get topicId() {
    return this.props.topicId;
  }

  set content(value: string) {
    this.props.content = value;
    this.touch();
  }

  get excerpt() {
    return this.content.substring(0, 120).trimEnd().concat("...");
  }

  get attachments() {
    return this.props.attachments;
  }

  set attachments(values: AnswerAttachmentList) {
    this.props.attachments = values;
    this.touch();
  }

  // Methods
  private touch() {
    this.props.updatedAt = new Date();
  }

  static create(
    props: Optional<AnswerProps, "createdAt" | "attachments">,
    id?: UniqueEntityId,
  ) {
    const answer = new Answer(
      {
        ...props,
        createdAt: new Date(),
        attachments: props.attachments ?? new AnswerAttachmentList(),
      },
      id,
    );

    const isNewAnswer = !id;
    if (isNewAnswer) answer.addDomainEvents(new AnswerCreatedEvent(answer));

    return answer;
  }
}
