import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeAnswer } from "test/factories/make-answer";
import { InMemoryAnswerAttachmentsRepository } from "test/repositories/in-memory-answer-attachments-repository";
import { InMemoryAnswerRepository } from "@/../test/repositories/in-memory-answer-repository";
import { EditAnswerUseCase } from "./edit-answer";

let inMemoryRepository: InMemoryAnswerRepository;
let inMemoryAnswerAttachmentsRepository: InMemoryAnswerAttachmentsRepository;
let sut: EditAnswerUseCase;

void describe("Edit answer", () => {
  beforeEach(() => {
    inMemoryAnswerAttachmentsRepository =
      new InMemoryAnswerAttachmentsRepository();
    inMemoryRepository = new InMemoryAnswerRepository(
      inMemoryAnswerAttachmentsRepository,
    );
    sut = new EditAnswerUseCase(
      inMemoryRepository,
      inMemoryAnswerAttachmentsRepository,
    );
  });

  void it("should be able to edit a answer", async () => {
    const createdAnswer = await makeAnswer(
      {
        authorId: new UniqueEntityId("author-1"),
      },
      new UniqueEntityId("answer-1"),
    );

    await inMemoryRepository.create(createdAnswer);

    const editedAnswer = await sut.execute({
      answerId: createdAnswer.id.toValue(),
      authorId: "author-1",
      content: "changed content",
      attachmentsIds: ["1", "3"],
    });

    assert.strictEqual(editedAnswer.isRight(), true);
    assert.equal(
      inMemoryRepository?.items[0]?.attachments.getItems().length,
      2,
    );
    assert.equal(
      inMemoryRepository?.items[0]?.attachments.getItems().at(0)?.attachmentId,
      "1",
    );
    assert.equal(
      inMemoryRepository?.items[0]?.attachments.getItems().at(1)?.attachmentId,
      "3",
    );
  });

  void it("should not be able to edit a answer from another user", async () => {
    const createdAnswer = await makeAnswer(
      {
        authorId: new UniqueEntityId("author-1"),
      },
      new UniqueEntityId("answer-1"),
    );

    await inMemoryRepository.create(createdAnswer);

    const editedAnswer = sut.execute({
      answerId: createdAnswer.id.toValue(),
      authorId: "author-2",
      content: "changed content",
      attachmentsIds: [],
    });

    assert.strictEqual((await editedAnswer).isLeft(), true);
  });
});
