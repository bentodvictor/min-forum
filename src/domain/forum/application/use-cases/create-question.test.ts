import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { InMemoryQuestionRepository } from "test/repositories/in-memory-question-repository";
import { QuestionUseCase } from "./create-question";

let inMemoryQuestionRepository: InMemoryQuestionRepository;
let sut: QuestionUseCase;

void describe("Create a Question", () => {
  void beforeEach(() => {
    inMemoryQuestionRepository = new InMemoryQuestionRepository();
    sut = new QuestionUseCase(inMemoryQuestionRepository);
  });

  void it("should be able to create a question", async () => {
    const question = await sut.execute({
      authorId: "1",
      content: "Test Content",
      title: "Test Title",
      attachmentsIds: ["1", "2"],
    });

    assert.equal(
      question.isRight() && question.value.attachments.currentItems.length,
      2,
    );
    assert.equal(
      question.isRight() &&
        question.value.attachments.getItems().at(0)?.attachmentId,
      "1",
    );
    assert.equal(
      question.isRight() &&
        question.value.attachments.getItems().at(1)?.attachmentId,
      "2",
    );
  });
});
