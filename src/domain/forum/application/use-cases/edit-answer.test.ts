import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeAnswer } from "test/factories/make-answer";
import { InMemoryAnswerRepository } from "../../../../../test/repositories/in-memory-answer-repository";
import { EditAnswerUseCase } from "./edit-answer";

let inMemoryRepository: InMemoryAnswerRepository;
let sut: EditAnswerUseCase;

void describe("Edit answer", () => {
  beforeEach(() => {
    inMemoryRepository = new InMemoryAnswerRepository();
    sut = new EditAnswerUseCase(inMemoryRepository);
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
    });

    assert.strictEqual(editedAnswer.isRight(), true);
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
    });

    assert.strictEqual((await editedAnswer).isLeft(), true);
  });
});
