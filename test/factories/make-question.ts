import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import {
  Question,
  type QuestionProps,
} from "@/domain/forum/enterprise/entities/question";
import { faker } from "@faker-js/faker";

// eslint-disable-next-line @typescript-eslint/require-await
export async function makeQuestion(
  override: Partial<QuestionProps> = {},
  id?: UniqueEntityId,
) {
  const quesiton = Question.create(
    {
      authorId: new UniqueEntityId(),
      content: faker.lorem.sentence(),
      title: faker.lorem.text(),
      ...override,
    },
    id,
  );

  return quesiton;
}
