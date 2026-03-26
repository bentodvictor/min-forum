import { InMemoryTopicAttachmentsRepository } from "@/../test/repositories/in-memory-topic-attachments-repository";
import { InMemoryTopicRepository } from "@/../test/repositories/in-memory-topic-repository";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeTopic } from "test/factories/make-topic";
import { makeTopicAttachment } from "test/factories/make-topic-attachment";
import { DeleteTopicUseCase } from "./delete-topic";

let inMemoryRepository: InMemoryTopicRepository;
let inMemoryTopicAttachmentsRepository: InMemoryTopicAttachmentsRepository;
let sut: DeleteTopicUseCase;

void describe("Delete topic", () => {
  beforeEach(() => {
    inMemoryTopicAttachmentsRepository =
      new InMemoryTopicAttachmentsRepository();
    inMemoryRepository = new InMemoryTopicRepository(
      inMemoryTopicAttachmentsRepository,
    );
    sut = new DeleteTopicUseCase(inMemoryRepository);
  });

  void it("should be able to delete a topic", async () => {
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

    const deletedTopic = await sut.execute({
      topicId: createdTopic.id.toString(),
      authorId: "author-1",
    });

    assert.equal(inMemoryTopicAttachmentsRepository.items.length, 0);
    assert.strictEqual(deletedTopic.isRight(), true);
    assert.strictEqual(inMemoryRepository.items.length, 0);
  });

  void it("should not be able to delete a topic from another user", async () => {
    const createdTopic = await makeTopic(
      {
        authorId: new UniqueEntityId("author-1"),
      },
      new UniqueEntityId("topic-1"),
    );

    await inMemoryRepository.create(createdTopic);

    const deletedTopic = sut.execute({
      topicId: "topic-2",
      authorId: "author-1",
    });

    assert.strictEqual((await deletedTopic).isLeft(), true);
  });
});
