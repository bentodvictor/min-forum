import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import {
  Answer,
  type AnswerProps,
} from "@/domain/forum/enterprise/entities/answer";
import { faker } from "@faker-js/faker";

// eslint-disable-next-line @typescript-eslint/require-await
export async function makeAnswer(
  override: Partial<AnswerProps> = {},
  id?: UniqueEntityId,
) {
  const quesiton = Answer.create(
    {
      authorId: new UniqueEntityId(),
      questionId: new UniqueEntityId(),
      content: faker.lorem.sentence(),
      ...override,
    },
    id,
  );

  return quesiton;
}
