import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeQuestion } from "test/factories/make-question";
import { InMemoryQuestionRepository } from "../../../../../test/repositories/in-memory-question-repository";
import { DeleteQuestionUseCase } from "./delete-question";

let inMemoryRepository: InMemoryQuestionRepository;
let sut: DeleteQuestionUseCase;

void describe("Delete question", () => {
  beforeEach(() => {
    inMemoryRepository = new InMemoryQuestionRepository();
    sut = new DeleteQuestionUseCase(inMemoryRepository);
  });

  void it("should be able to delete a question", async () => {
    const createdQuestion = await makeQuestion(
      {
        authorId: new UniqueEntityId("author-1"),
      },
      new UniqueEntityId("question-1"),
    );

    await inMemoryRepository.create(createdQuestion);

    const deletedQuestion = await sut.execute({
      questionId: "question-1",
      authorId: "author-1",
    });

    assert.strictEqual(deletedQuestion.isRight(), true);
    assert.strictEqual(inMemoryRepository.items.length, 0);
  });

  void it("should not be able to delete a question from another user", async () => {
    const createdQuestion = await makeQuestion(
      {
        authorId: new UniqueEntityId("author-1"),
      },
      new UniqueEntityId("question-1"),
    );

    await inMemoryRepository.create(createdQuestion);

    const deletedQuestion = sut.execute({
      questionId: "question-2",
      authorId: "author-1",
    });

    assert.strictEqual((await deletedQuestion).isLeft(), true);
  });
});
