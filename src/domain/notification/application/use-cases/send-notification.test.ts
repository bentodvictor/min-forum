import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { NotificationUseCase } from "./send-notification";
import { InMemoryNotificationsRepository } from "test/repositories/in-memory-notifications-repository";

let inMemoryNotificationsRepository: InMemoryNotificationsRepository;
let sut: NotificationUseCase;

void describe("Send Notification", () => {
  void beforeEach(() => {
    inMemoryNotificationsRepository = new InMemoryNotificationsRepository();
    sut = new NotificationUseCase(inMemoryNotificationsRepository);
  });

  void it("should be able to send a notification", async () => {
    const notification = await sut.execute({
      recipientId: "1",
      content: "Test notify",
      title: "Test notify",
    });

    assert.equal(notification.isRight() && notification.value.recipientId, "1");
  });
});
