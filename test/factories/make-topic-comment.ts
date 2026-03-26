import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import {
  TopicComment,
  type TopicCommentProps,
} from "@/domain/forum/enterprise/entities/topic-comment";
import { faker } from "@faker-js/faker";

// eslint-disable-next-line @typescript-eslint/require-await
export async function makeTopicComment(
  override: Partial<TopicCommentProps> = {},
  id?: UniqueEntityId,
) {
  const topicComment = TopicComment.create(
    {
      authorId: new UniqueEntityId(),
      topicId: new UniqueEntityId(),
      content: faker.lorem.sentence(),
      ...override,
    },
    id,
  );

  return topicComment;
}
