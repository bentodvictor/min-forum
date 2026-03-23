import { beforeEach, describe, it } from "node:test";
import { InMemoryQuestionRepository } from "../../../../../test/repositories/in-memory-question-repository";
import { ListRecentQuestionBySlugUseCase } from "./list-recent-questions";
import { makeQuestion } from "test/factories/make-question";
import assert from "node:assert";

let inMemoryRepository: InMemoryQuestionRepository;
let sut: ListRecentQuestionBySlugUseCase;

void describe("Get a question by Slug", () => {
  beforeEach(() => {
    inMemoryRepository = new InMemoryQuestionRepository();
    sut = new ListRecentQuestionBySlugUseCase(inMemoryRepository);
  });

  void it("should be able to list recent questions", async () => {
    await inMemoryRepository.create(
      await makeQuestion({ createdAt: new Date(2026, 0, 20) }),
    );
    await inMemoryRepository.create(
      await makeQuestion({ createdAt: new Date(2026, 0, 18) }),
    );
    await inMemoryRepository.create(
      await makeQuestion({ createdAt: new Date(2026, 0, 23) }),
    );

    const questions = await sut.execute({ page: 1 });

    assert.strictEqual(questions.isRight() && questions.value.length, 3);
    assert.deepStrictEqual(
      questions.isRight() && questions.value.map((q) => q.createdAt.getTime()),
      [
        new Date(2026, 0, 23).getTime(),
        new Date(2026, 0, 20).getTime(),
        new Date(2026, 0, 18).getTime(),
      ],
    );
  });

  void it("should be able to list paginated answers from a question", async () => {
    for (let i = 1; i <= 22; i++) {
      await inMemoryRepository.create(await makeQuestion());
    }

    const questions = await sut.execute({
      page: 2,
    });

    assert.strictEqual(questions.isRight() && questions.value.length, 2);
  });
});
