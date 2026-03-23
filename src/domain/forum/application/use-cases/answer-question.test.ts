import { beforeEach, describe, it } from "node:test";
import { AnswerQuestionUseCase } from "./answer-question";
import assert from "node:assert";
import { InMemoryAnswerRepository } from "test/repositories/in-memory-answer-repository";

let inMemoryAnswerRepository: InMemoryAnswerRepository;
let sut: AnswerQuestionUseCase;

void describe("Answer a Question", () => {
  beforeEach(() => {
    inMemoryAnswerRepository = new InMemoryAnswerRepository();
    sut = new AnswerQuestionUseCase(inMemoryAnswerRepository);
  });

  void it("should be able to answer a question", async () => {
    const answerContent = "New answer";

    const result = await sut.execute({
      questionId: "1",
      instructorId: "1",
      content: answerContent,
    });

    assert.equal(result.isRight(), true);
    assert.equal(inMemoryAnswerRepository.items[0]?.content, answerContent);
  });
});
