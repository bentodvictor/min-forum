import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeAnswer } from "test/factories/make-answer";
import { makeTopic } from "test/factories/make-topic";
import { InMemoryAnswerAttachmentsRepository } from "test/repositories/in-memory-answer-attachments-repository";
import { InMemoryAnswerRepository } from "test/repositories/in-memory-answer-repository";
import { InMemoryNotificationsRepository } from "test/repositories/in-memory-notifications-repository";
import { InMemoryTopicAttachmentsRepository } from "test/repositories/in-memory-topic-attachments-repository";
import { InMemoryTopicRepository } from "test/repositories/in-memory-topic-repository";
import { NotificationUseCase } from "../use-cases/send-notification";
import { OnAnswerCreated } from "./on-answer-created";

let inMemoryTopicAttachmentsRepository: InMemoryTopicAttachmentsRepository;
let inMemoryTopicRepository: InMemoryTopicRepository;
let inMemoryAnswerAttachmentsRepository: InMemoryAnswerAttachmentsRepository;
let inMemoryAnswerRepository: InMemoryAnswerRepository;
let inMemoryNotificationRepository: InMemoryNotificationsRepository;
let sut: NotificationUseCase;

let called = false;
let originalExecute: NotificationUseCase["execute"];

void describe("On best answer chosen", () => {
  beforeEach(() => {
    inMemoryAnswerAttachmentsRepository =
      new InMemoryAnswerAttachmentsRepository();
    inMemoryAnswerRepository = new InMemoryAnswerRepository(
      inMemoryAnswerAttachmentsRepository,
    );
    inMemoryTopicAttachmentsRepository =
      new InMemoryTopicAttachmentsRepository();
    inMemoryTopicRepository = new InMemoryTopicRepository(
      inMemoryTopicAttachmentsRepository,
    );
    inMemoryNotificationRepository = new InMemoryNotificationsRepository();
    sut = new NotificationUseCase(inMemoryNotificationRepository);

    // install manual spy
    originalExecute = sut.execute.bind(sut);
    called = false;

    sut.execute = (async (...args: unknown[]) => {
      called = true;
      // preserve original behavior if needed
      // @ts-expect-error assign for test spy
      return originalExecute.apply(sut, args);
    }) as typeof sut.execute;

    new OnAnswerCreated(inMemoryTopicRepository, sut);
  });

  void it("should be able to send a notification when a best answer is chosen", async () => {
    const topic = await makeTopic();
    const answer = await makeAnswer({ topicId: topic.id });

    await inMemoryTopicRepository.create(topic);
    await inMemoryAnswerRepository.create(answer);

    topic.bestAnswerId = answer.id;

    await inMemoryTopicRepository.save(topic);

    assert.equal(
      called,
      true,
      "NotificationUseCase.execute should have been called",
    );
  });
});
