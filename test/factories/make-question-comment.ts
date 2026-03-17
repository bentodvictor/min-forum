import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import {
  QuestionComment,
  type QuestionCommentProps,
} from "@/domain/forum/enterprise/entities/question-comment";
import { faker } from "@faker-js/faker";

// eslint-disable-next-line @typescript-eslint/require-await
export async function makeQuestionComment(
  override: Partial<QuestionCommentProps> = {},
  id?: UniqueEntityId,
) {
  const questionComment = QuestionComment.create(
    {
      authorId: new UniqueEntityId(),
      questionId: new UniqueEntityId(),
      content: faker.lorem.sentence(),
      ...override,
    },
    id,
  );

  return questionComment;
}
