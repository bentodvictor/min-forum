import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import {
  Topic,
  type TopicProps,
} from "@/domain/forum/enterprise/entities/topic";
import { faker } from "@faker-js/faker";

// eslint-disable-next-line @typescript-eslint/require-await
export async function makeTopic(
  override: Partial<TopicProps> = {},
  id?: UniqueEntityId,
) {
  const quesiton = Topic.create(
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
