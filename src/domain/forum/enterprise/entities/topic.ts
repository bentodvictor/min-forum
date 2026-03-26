import { AggregateRoot } from "@/core/entities/aggregate-root";
import type { UniqueEntityId } from "@/core/entities/unique-entity-id";
import type { Optional } from "@/core/types/optional";
import { TopicBestAnswerChosenEvent } from "../events/topic-best-answer-chosen-event";
import { TopicAttachmentList } from "./topic-attachment-list";
import { Slug } from "./value-objects/slug";

export interface TopicProps {
  title: string;
  content: string;
  slug: Slug;
  authorId: UniqueEntityId;
  bestAnswerId?: UniqueEntityId;
  createdAt: Date;
  updatedAt?: Date;
  attachments: TopicAttachmentList;
}

export class Topic extends AggregateRoot<TopicProps> {
  // Properties
  get slug() {
    return this.props.slug;
  }

  get createdAt() {
    return this.props.createdAt;
  }

  get authorId() {
    return this.props.authorId;
  }

  get content() {
    return this.props.content;
  }

  set content(value: string) {
    this.props.content = value;
    this.touch();
  }

  get bestAnswerId(): UniqueEntityId | undefined {
    return this.props.bestAnswerId;
  }

  set bestAnswerId(value: UniqueEntityId) {
    if (value && value !== this.props.bestAnswerId) {
      this.addDomainEvents(new TopicBestAnswerChosenEvent(this, value));
    }

    this.props.bestAnswerId = value;
    this.touch();
  }

  get title() {
    return this.props.title;
  }

  set title(value: string) {
    this.props.title = value;
  }

  setTitle(value: string) {
    this.props.title = value;
    this.updateSlug(value);
    this.touch();
  }

  // Methods
  private touch() {
    this.props.updatedAt = new Date();
  }

  private updateSlug(title: string) {
    this.props.slug = Slug.createFromText(title);
  }

  get attachments() {
    return this.props.attachments;
  }

  set attachments(values: TopicAttachmentList) {
    this.props.attachments = values;
    this.touch();
  }

  static create(
    props: Optional<TopicProps, "createdAt" | "slug" | "attachments">,
    id?: UniqueEntityId,
  ) {
    const topic = new Topic(
      {
        ...props,
        slug: props.slug ?? Slug.createFromText(props.title),
        createdAt: props.createdAt ?? new Date(),
        attachments: props.attachments ?? new TopicAttachmentList(),
      },
      id,
    );

    return topic;
  }
}
