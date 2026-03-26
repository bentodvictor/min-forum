import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { InMemoryAnswerAttachmentsRepository } from "test/repositories/in-memory-answer-attachments-repository";
import { InMemoryAnswerRepository } from "test/repositories/in-memory-answer-repository";
import { AnswerTopicUseCase } from "./answer-topic";

let inMemoryAnswerRepository: InMemoryAnswerRepository;
let inMemoryAnswerAttachmentsRepository: InMemoryAnswerAttachmentsRepository;
let sut: AnswerTopicUseCase;

void describe("Answer a Topic", () => {
  beforeEach(() => {
    inMemoryAnswerAttachmentsRepository =
      new InMemoryAnswerAttachmentsRepository();
    inMemoryAnswerRepository = new InMemoryAnswerRepository(
      inMemoryAnswerAttachmentsRepository,
    );
    sut = new AnswerTopicUseCase(inMemoryAnswerRepository);
  });

  void it("should be able to answer a topic", async () => {
    const answerContent = "New answer";

    const result = await sut.execute({
      topicId: "1",
      instructorId: "1",
      content: answerContent,
      attachmentIds: ["1", "2"],
    });

    assert.equal(result.isRight(), true);
    assert.equal(inMemoryAnswerRepository.items[0]?.content, answerContent);

    assert.equal(
      result.isRight() && result.value.attachments.currentItems.length,
      2,
    );
    assert.equal(
      result.isRight() &&
        result.value.attachments.getItems().at(0)?.attachmentId,
      "1",
    );
    assert.equal(
      result.isRight() &&
        result.value.attachments.getItems().at(1)?.attachmentId,
      "2",
    );
  });
});
