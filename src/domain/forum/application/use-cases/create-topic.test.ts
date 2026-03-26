import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { InMemoryTopicAttachmentsRepository } from "test/repositories/in-memory-topic-attachments-repository";
import { InMemoryTopicRepository } from "test/repositories/in-memory-topic-repository";
import { TopicUseCase } from "./create-topic";

let inMemoryTopicRepository: InMemoryTopicRepository;
let inMemoryTopicAttachmentsRepository: InMemoryTopicAttachmentsRepository;
let sut: TopicUseCase;

void describe("Create a Topic", () => {
  void beforeEach(() => {
    inMemoryTopicAttachmentsRepository =
      new InMemoryTopicAttachmentsRepository();
    inMemoryTopicRepository = new InMemoryTopicRepository(
      inMemoryTopicAttachmentsRepository,
    );
    sut = new TopicUseCase(inMemoryTopicRepository);
  });

  void it("should be able to create a topic", async () => {
    const topic = await sut.execute({
      authorId: "1",
      content: "Test Content",
      title: "Test Title",
      attachmentsIds: ["1", "2"],
    });

    assert.equal(
      topic.isRight() && topic.value.attachments.currentItems.length,
      2,
    );
    assert.equal(
      topic.isRight() && topic.value.attachments.getItems().at(0)?.attachmentId,
      "1",
    );
    assert.equal(
      topic.isRight() && topic.value.attachments.getItems().at(1)?.attachmentId,
      "2",
    );
  });
});
