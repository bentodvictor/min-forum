import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeQuestion } from "test/factories/make-question";
import { makeQuestionAttachment } from "test/factories/make-question-attachment";
import { InMemoryQuestionAttachmentsRepository } from "../../../../../test/repositories/in-memory-question-attachments-repository";
import { InMemoryQuestionRepository } from "../../../../../test/repositories/in-memory-question-repository";
import { EditQuestionUseCase } from "./edit-question";

let inMemoryRepository: InMemoryQuestionRepository;
let inMemoryQuestionAttachmentsRepository: InMemoryQuestionAttachmentsRepository;
let sut: EditQuestionUseCase;

void describe("Edit question", () => {
  beforeEach(() => {
    inMemoryQuestionAttachmentsRepository =
      new InMemoryQuestionAttachmentsRepository();
    inMemoryRepository = new InMemoryQuestionRepository(
      inMemoryQuestionAttachmentsRepository,
    );
    sut = new EditQuestionUseCase(
      inMemoryRepository,
      inMemoryQuestionAttachmentsRepository,
    );
  });

  void it("should be able to edit a question", async () => {
    const createdQuestion = await makeQuestion(
      {
        authorId: new UniqueEntityId("author-1"),
      },
      new UniqueEntityId("question-1"),
    );

    await inMemoryRepository.create(createdQuestion);

    inMemoryQuestionAttachmentsRepository.items.push(
      await makeQuestionAttachment({
        questionId: createdQuestion.id,
        attachmentId: new UniqueEntityId("1"),
      }),
      await makeQuestionAttachment({
        questionId: createdQuestion.id,
        attachmentId: new UniqueEntityId("2"),
      }),
    );

    await sut.execute({
      questionId: createdQuestion.id.toValue(),
      authorId: "author-1",
      content: "changed content",
      title: "changed title",
      attachmentsIds: ["1", "3"],
    });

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

  void it("should not be able to edit a question from another user", async () => {
    const createdQuestion = await makeQuestion(
      {
        authorId: new UniqueEntityId("author-1"),
      },
      new UniqueEntityId("question-1"),
    );

    await inMemoryRepository.create(createdQuestion);

    const result = await sut.execute({
      questionId: createdQuestion.id.toValue(),
      authorId: "author-2",
      content: "changed content",
      title: "changed title",
      attachmentsIds: [],
    });

    assert.strictEqual(result.isLeft(), true);
  });
});
