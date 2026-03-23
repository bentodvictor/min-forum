import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { InMemoryAnswerRepository } from "test/repositories/in-memory-answer-repository";
import { ListQuestionAnswerUseCase } from "./list-question-answers";
import { makeAnswer } from "test/factories/make-answer";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";

let inMemoryRepository: InMemoryAnswerRepository;
let sut: ListQuestionAnswerUseCase;

void describe("Get a question by Slug", () => {
  beforeEach(() => {
    inMemoryRepository = new InMemoryAnswerRepository();
    sut = new ListQuestionAnswerUseCase(inMemoryRepository);
  });

  void it("should be able to list recent questions", async () => {
    await inMemoryRepository.create(
      await makeAnswer({ questionId: new UniqueEntityId("question-01") }),
    );
    await inMemoryRepository.create(
      await makeAnswer({ questionId: new UniqueEntityId("question-01") }),
    );
    await inMemoryRepository.create(
      await makeAnswer({ questionId: new UniqueEntityId("question-01") }),
    );

    const answers = await sut.execute({
      questionId: "question-01",
      page: 1,
    });

    assert.strictEqual(answers.isRight() && answers.value?.length, 3);
  });

  void it("should be able to list paginated answers from a question", async () => {
    for (let i = 1; i <= 22; i++) {
      await inMemoryRepository.create(
        await makeAnswer({
          questionId: new UniqueEntityId("question-02"),
        }),
      );
    }

    const answers = await sut.execute({
      questionId: "question-02",
      page: 2,
    });

    assert.strictEqual(answers.isRight() && answers.value?.length, 2);
  });
});
