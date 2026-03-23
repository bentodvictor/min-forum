import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeAnswerComment } from "test/factories/make-answer-comment";
import { InMemoryAnswerCommentsRepository } from "test/repositories/in-memory-answer-comments-repository";
import { ListAnswerCommentsUseCase } from "./list-answer-comments";

let inMemoryRepository: InMemoryAnswerCommentsRepository;
let sut: ListAnswerCommentsUseCase;

void describe("List answers comments", () => {
  beforeEach(() => {
    inMemoryRepository = new InMemoryAnswerCommentsRepository();
    sut = new ListAnswerCommentsUseCase(inMemoryRepository);
  });

  void it("should be able to list recent answer comments", async () => {
    await inMemoryRepository.create(
      await makeAnswerComment({
        answerId: new UniqueEntityId("answer-01"),
      }),
    );
    await inMemoryRepository.create(
      await makeAnswerComment({
        answerId: new UniqueEntityId("answer-01"),
      }),
    );
    await inMemoryRepository.create(
      await makeAnswerComment({
        answerId: new UniqueEntityId("answer-01"),
      }),
    );

    const answerComment = await sut.execute({
      answerId: "answer-01",
      page: 1,
    });

    assert.strictEqual(answerComment.isRight(), true);
  });

  void it("should be able to list paginated comments from a answer", async () => {
    for (let i = 1; i <= 22; i++) {
      await inMemoryRepository.create(
        await makeAnswerComment({
          answerId: new UniqueEntityId("answer-01"),
        }),
      );
    }

    const answerComment = await sut.execute({
      answerId: "answer-01",
      page: 2,
    });

    assert.strictEqual(
      answerComment.isRight() && answerComment?.value?.length,
      2,
    );
  });
});
