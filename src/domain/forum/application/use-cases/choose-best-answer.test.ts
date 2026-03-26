import { InMemoryAnswerAttachmentsRepository } from "@/../test/repositories/in-memory-answer-attachments-repository";
import { InMemoryTopicRepository } from "@/../test/repositories/in-memory-topic-repository";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeAnswer } from "test/factories/make-answer";
import { makeTopic } from "test/factories/make-topic";
import { InMemoryAnswerRepository } from "test/repositories/in-memory-answer-repository";
import { InMemoryTopicAttachmentsRepository } from "test/repositories/in-memory-topic-attachments-repository";
import { ChooseBestAnswerUseCase } from "./choose-best-answer";

let inMemoryRepository: InMemoryAnswerRepository;
let inMemoryAnswerAttachmentsRepository: InMemoryAnswerAttachmentsRepository;
let inMemoryTopicAttachmentsRepository: InMemoryTopicAttachmentsRepository;
let inMemoryTopicRepository: InMemoryTopicRepository;
let sut: ChooseBestAnswerUseCase;

void describe("Edit topic", () => {
  beforeEach(() => {
    inMemoryAnswerAttachmentsRepository =
      new InMemoryAnswerAttachmentsRepository();
    inMemoryTopicAttachmentsRepository =
      new InMemoryTopicAttachmentsRepository();
    inMemoryRepository = new InMemoryAnswerRepository(
      inMemoryAnswerAttachmentsRepository,
    );
    inMemoryTopicRepository = new InMemoryTopicRepository(
      inMemoryTopicAttachmentsRepository,
    );
    sut = new ChooseBestAnswerUseCase(
      inMemoryRepository,
      inMemoryTopicRepository,
    );
  });

  void it("should be able to choose the best answer", async () => {
    const createdTopic = await makeTopic();

    const answer = await makeAnswer({
      topicId: createdTopic.id,
    });

    await inMemoryTopicRepository.create(createdTopic);
    await inMemoryRepository.create(answer);

    const result = await sut.execute({
      answerId: answer.id.toString(),
      authorId: createdTopic.authorId.toString(),
    });

    assert.strictEqual(result.isRight(), true);
    assert.strictEqual(
      inMemoryTopicRepository.items[0]?.bestAnswerId,
      answer.id,
    );
  });

  void it("should not be able to choose a best answer from a different author", async () => {
    const createdTopic = await makeTopic({
      authorId: new UniqueEntityId("author-1"),
    });

    const answer = await makeAnswer({
      topicId: createdTopic.id,
    });

    await inMemoryTopicRepository.create(createdTopic);
    await inMemoryRepository.create(answer);

    const badCreation = await sut.execute({
      answerId: answer.id.toString(),
      authorId: "author-2",
    });

    assert.strictEqual(badCreation.isLeft(), true);
    assert.strictEqual(badCreation.value instanceof NotAllowedError, true);
  });
});
