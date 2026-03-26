import type { UniqueEntityId } from "@/core/entities/unique-entity-id";
import type { Optional } from "@/core/types/optional";
import { Comment, type CommentProps } from "./comment";

export interface TopicCommentProps extends CommentProps {
  topicId: UniqueEntityId;
}

export class TopicComment extends Comment<TopicCommentProps> {
  get topicId() {
    return this.props.topicId;
  }

  static create(
    props: Optional<TopicCommentProps, "createdAt">,
    id?: UniqueEntityId,
  ) {
    const topicComment = new TopicComment(
      { ...props, createdAt: new Date() },
      id,
    );

    return topicComment;
  }
}
