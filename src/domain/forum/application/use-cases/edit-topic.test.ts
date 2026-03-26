import { InMemoryTopicAttachmentsRepository } from "@/../test/repositories/in-memory-topic-attachments-repository";
import { InMemoryTopicRepository } from "@/../test/repositories/in-memory-topic-repository";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeTopic } from "test/factories/make-topic";
import { makeTopicAttachment } from "test/factories/make-topic-attachment";
import { EditTopicUseCase } from "./edit-topic";

let inMemoryRepository: InMemoryTopicRepository;
let inMemoryTopicAttachmentsRepository: InMemoryTopicAttachmentsRepository;
let sut: EditTopicUseCase;

void describe("Edit topic", () => {
  beforeEach(() => {
    inMemoryTopicAttachmentsRepository =
      new InMemoryTopicAttachmentsRepository();
    inMemoryRepository = new InMemoryTopicRepository(
      inMemoryTopicAttachmentsRepository,
    );
    sut = new EditTopicUseCase(
      inMemoryRepository,
      inMemoryTopicAttachmentsRepository,
    );
  });

  void it("should be able to edit a topic", async () => {
    const createdTopic = await makeTopic(
      {
        authorId: new UniqueEntityId("author-1"),
      },
      new UniqueEntityId("topic-1"),
    );

    await inMemoryRepository.create(createdTopic);

    inMemoryTopicAttachmentsRepository.items.push(
      await makeTopicAttachment({
        topicId: createdTopic.id,
        attachmentId: new UniqueEntityId("1"),
      }),
      await makeTopicAttachment({
        topicId: createdTopic.id,
        attachmentId: new UniqueEntityId("2"),
      }),
    );

    await sut.execute({
      topicId: createdTopic.id.toValue(),
      authorId: "author-1",
      content: "changed content",
      title: "changed title",
      attachmentsIds: ["1", "3"],
    });

    assert.equal(
      inMemoryRepository?.items[0]?.attachments.getItems().length,
      2,
    );
    assert.equal(
      inMemoryRepository?.items[0]?.attachments.getItems().at(0)?.attachmentId,
      "1",
    );
    assert.equal(
      inMemoryRepository?.items[0]?.attachments.getItems().at(1)?.attachmentId,
      "3",
    );
  });

  void it("should not be able to edit a topic from another user", async () => {
    const createdTopic = await makeTopic(
      {
        authorId: new UniqueEntityId("author-1"),
      },
      new UniqueEntityId("topic-1"),
    );

    await inMemoryRepository.create(createdTopic);

    const result = await sut.execute({
      topicId: createdTopic.id.toValue(),
      authorId: "author-2",
      content: "changed content",
      title: "changed title",
      attachmentsIds: [],
    });

    assert.strictEqual(result.isLeft(), true);
  });
});
