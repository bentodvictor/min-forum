import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import {
  Notification,
  type NotificationProps,
} from "@/domain/notification/enterprise/notification";
import { faker } from "@faker-js/faker";

// eslint-disable-next-line @typescript-eslint/require-await
export async function makeNotification(
  override: Partial<NotificationProps> = {},
  id?: UniqueEntityId,
) {
  const notification = Notification.create(
    {
      recipientId: new UniqueEntityId(),
      title: faker.lorem.sentence(),
      content: faker.lorem.sentence(),
      ...override,
    },
    id,
  );

  return notification;
}
