import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { InMemoryNotificationsRepository } from "test/repositories/in-memory-notifications-repository";
import { makeNotification } from "test/factories/make-notification";
import { ReadNotificationUseCase } from "./read-notification";

let inMemoryNotificationsRepository: InMemoryNotificationsRepository;
let sut: ReadNotificationUseCase;

void describe("Read Notification", () => {
  void beforeEach(() => {
    inMemoryNotificationsRepository = new InMemoryNotificationsRepository();
    sut = new ReadNotificationUseCase(inMemoryNotificationsRepository);
  });

  void it("should be able to read a notification", async () => {
    const notification = await makeNotification();

    await inMemoryNotificationsRepository.create(notification);

    const result = await sut.exec({
      recipientId: notification.recipientId.toString(),
      notificationId: notification.id.toString(),
    });

    assert.equal(result.isRight() && result.value.notification.id, notification.id);
  });
});
