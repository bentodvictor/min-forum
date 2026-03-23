import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeAnswer } from "test/factories/make-answer";
import { makeQuestion } from "test/factories/make-question";
import { InMemoryAnswerRepository } from "test/repositories/in-memory-answer-repository";
import { InMemoryQuestionRepository } from "../../../../../test/repositories/in-memory-question-repository";
import { ChooseBestAnswerUseCase } from "./choose-best-answer";
import { NotAllowedError } from "./errors/not-allowed-error";

let inMemoryRepository: InMemoryAnswerRepository;
let inMemoryQuestionRepository: InMemoryQuestionRepository;
let sut: ChooseBestAnswerUseCase;

void describe("Edit question", () => {
  beforeEach(() => {
    inMemoryRepository = new InMemoryAnswerRepository();
    inMemoryQuestionRepository = new InMemoryQuestionRepository();
    sut = new ChooseBestAnswerUseCase(
      inMemoryRepository,
      inMemoryQuestionRepository,
    );
  });

  void it("should be able to choose the best answer", async () => {
    const createdQuestion = await makeQuestion();

    const answer = await makeAnswer({
      questionId: createdQuestion.id,
    });

    await inMemoryQuestionRepository.create(createdQuestion);
    await inMemoryRepository.create(answer);

    await sut.execute({
      answerId: answer.id.toString(),
      authorId: createdQuestion.authorId.toString(),
    });

    assert.strictEqual(
      inMemoryQuestionRepository.items[0]?.bestAnswerId,
      answer.id,
    );
  });

  void it("should not be able to choose a best answer from a different author", async () => {
    const createdQuestion = await makeQuestion({
      authorId: new UniqueEntityId("author-1"),
    });

    const answer = await makeAnswer({
      questionId: createdQuestion.id,
    });

    await inMemoryQuestionRepository.create(createdQuestion);
    await inMemoryRepository.create(answer);

    const badCreation = await sut.execute({
      answerId: answer.id.toString(),
      authorId: "author-2",
    });

    assert.strictEqual(badCreation.isLeft(), true);
    assert.strictEqual(badCreation.value instanceof NotAllowedError, true);
  });
});
