import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeAnswer } from "test/factories/make-answer";
import { InMemoryAnswerRepository } from "../../../../../test/repositories/in-memory-answer-repository";
import { DeleteAnswerUseCase } from "./delete-answer";

let inMemoryRepository: InMemoryAnswerRepository;
let sut: DeleteAnswerUseCase;

void describe("Delete answer", () => {
  beforeEach(() => {
    inMemoryRepository = new InMemoryAnswerRepository();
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

    const result = await sut.execute({
      answerId: "answer-1",
      authorId: "author-1",
    });
    assert.strictEqual(result.isRight(), true);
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
