import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeQuestionComment } from "test/factories/make-question-comment";
import { InMemoryQuestionCommentsRepository } from "test/repositories/in-memory-question-comments-repository";
import { ListQuestionCommentsUseCase } from "./list-question-comments";

let inMemoryRepository: InMemoryQuestionCommentsRepository;
let sut: ListQuestionCommentsUseCase;

void describe("List questions comments", () => {
  beforeEach(() => {
    inMemoryRepository = new InMemoryQuestionCommentsRepository();
    sut = new ListQuestionCommentsUseCase(inMemoryRepository);
  });

  void it("should be able to list recent question comments", async () => {
    await inMemoryRepository.create(
      await makeQuestionComment({
        questionId: new UniqueEntityId("question-01"),
      }),
    );
    await inMemoryRepository.create(
      await makeQuestionComment({
        questionId: new UniqueEntityId("question-01"),
      }),
    );
    await inMemoryRepository.create(
      await makeQuestionComment({
        questionId: new UniqueEntityId("question-01"),
      }),
    );

    const questionComment = await sut.execute({
      questionId: "question-01",
      page: 1,
    });

    assert.strictEqual(
      questionComment.isRight() && questionComment.value.length,
      3,
    );
  });

  void it("should be able to list paginated comments from a question", async () => {
    for (let i = 1; i <= 22; i++) {
      await inMemoryRepository.create(
        await makeQuestionComment({
          questionId: new UniqueEntityId("question-01"),
        }),
      );
    }

    const questionComment = await sut.execute({
      questionId: "question-01",
      page: 2,
    });

    assert.strictEqual(
      questionComment.isRight() && questionComment.value.length,
      2,
    );
  });
});
