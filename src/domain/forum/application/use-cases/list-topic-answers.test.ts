import { InMemoryAnswerAttachmentsRepository } from "@/../test/repositories/in-memory-answer-attachments-repository";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeAnswer } from "test/factories/make-answer";
import { InMemoryAnswerRepository } from "test/repositories/in-memory-answer-repository";
import { ListTopicAnswerUseCase } from "./list-topic-answers";

let inMemoryRepository: InMemoryAnswerRepository;
let inMemoryAnswerAttachmentsRepository: InMemoryAnswerAttachmentsRepository;
let sut: ListTopicAnswerUseCase;

void describe("Get a topic by Slug", () => {
  beforeEach(() => {
    inMemoryAnswerAttachmentsRepository =
      new InMemoryAnswerAttachmentsRepository();
    inMemoryRepository = new InMemoryAnswerRepository(
      inMemoryAnswerAttachmentsRepository,
    );
    sut = new ListTopicAnswerUseCase(inMemoryRepository);
  });

  void it("should be able to list recent topics", async () => {
    await inMemoryRepository.create(
      await makeAnswer({ topicId: new UniqueEntityId("topic-01") }),
    );
    await inMemoryRepository.create(
      await makeAnswer({ topicId: new UniqueEntityId("topic-01") }),
    );
    await inMemoryRepository.create(
      await makeAnswer({ topicId: new UniqueEntityId("topic-01") }),
    );

    const answers = await sut.execute({
      topicId: "topic-01",
      page: 1,
    });

    assert.strictEqual(answers.isRight() && answers.value?.length, 3);
  });

  void it("should be able to list paginated answers from a topic", async () => {
    for (let i = 1; i <= 22; i++) {
      await inMemoryRepository.create(
        await makeAnswer({
          topicId: new UniqueEntityId("topic-02"),
        }),
      );
    }

    const answers = await sut.execute({
      topicId: "topic-02",
      page: 2,
    });

    assert.strictEqual(answers.isRight() && answers.value?.length, 2);
  });
});
