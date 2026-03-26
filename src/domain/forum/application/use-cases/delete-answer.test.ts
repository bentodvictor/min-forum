import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeAnswer } from "test/factories/make-answer";
import { InMemoryAnswerRepository } from "@/../test/repositories/in-memory-answer-repository";
import { DeleteAnswerUseCase } from "./delete-answer";
import { InMemoryAnswerAttachmentsRepository } from "@/../test/repositories/in-memory-answer-attachments-repository";
import { makeAnswerAttachment } from "test/factories/make-answer-attachment";

let inMemoryRepository: InMemoryAnswerRepository;
let inMemoryAnswerAttachmentsRepository: InMemoryAnswerAttachmentsRepository;
let sut: DeleteAnswerUseCase;

void describe("Delete answer", () => {
  beforeEach(() => {
    inMemoryAnswerAttachmentsRepository =
      new InMemoryAnswerAttachmentsRepository();
    inMemoryRepository = new InMemoryAnswerRepository(
      inMemoryAnswerAttachmentsRepository,
    );
    sut = new DeleteAnswerUseCase(inMemoryRepository);
  });

  void it("should be able to delete a answer", async () => {
    const createdAnswer = await makeAnswer(
      {
        authorId: new UniqueEntityId("author-1"),
      },
      new UniqueEntityId("answer-1"),
    );

    await inMemoryRepository.create(createdAnswer);

    inMemoryAnswerAttachmentsRepository.items.push(
      await makeAnswerAttachment({
        answerId: createdAnswer.id,
        attachmentId: new UniqueEntityId("1"),
      }),
      await makeAnswerAttachment({
        answerId: createdAnswer.id,
        attachmentId: new UniqueEntityId("2"),
      }),
    );

    const result = await sut.execute({
      answerId: "answer-1",
      authorId: "author-1",
    });
    assert.strictEqual(result.isRight(), true);
    assert.strictEqual(inMemoryRepository.items.length, 0);
    assert.equal(inMemoryAnswerAttachmentsRepository.items.length, 0);
  });

  void it("should not be able to delete a answer from another user", async () => {
    const createdAnswer = await makeAnswer(
      {
        authorId: new UniqueEntityId("author-1"),
      },
      new UniqueEntityId("answer-1"),
    );

    await inMemoryRepository.create(createdAnswer);
    const deleteError = sut.execute({
      answerId: "answer-2",
      authorId: "author-1",
    });

    assert.strictEqual((await deleteError).isLeft(), true);
  });
});
