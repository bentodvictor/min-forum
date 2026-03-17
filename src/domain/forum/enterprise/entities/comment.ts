import { Entity } from "@/core/entities/entity";
import type { UniqueEntityId } from "@/core/entities/unique-entity-id";

export interface CommentProps {
  authorId: UniqueEntityId;
  content: string;
  createdAt: Date;
  updatedAt?: Date;
}

// Instances cannot be created
export abstract class Comment<
  Props extends CommentProps,
> extends Entity<Props> {
  // Properties
  get content() {
    return this.props.content;
  }

  get authorId() {
    return this.props.authorId;
  }

  set content(value: string) {
    this.props.content = value;
    this.touch();
  }

  get excerpt() {
    return this.content.substring(0, 120).trimEnd().concat("...");
  }

  // Methods
  private touch() {
    this.props.updatedAt = new Date();
  }
}
