import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeTopicComment } from "test/factories/make-topic-comment";
import { InMemoryTopicCommentsRepository } from "test/repositories/in-memory-topic-comments-repository";
import { ListTopicCommentsUseCase } from "./list-topic-comments";

let inMemoryRepository: InMemoryTopicCommentsRepository;
let sut: ListTopicCommentsUseCase;

void describe("List topics comments", () => {
  beforeEach(() => {
    inMemoryRepository = new InMemoryTopicCommentsRepository();
    sut = new ListTopicCommentsUseCase(inMemoryRepository);
  });

  void it("should be able to list recent topic comments", async () => {
    await inMemoryRepository.create(
      await makeTopicComment({
        topicId: new UniqueEntityId("topic-01"),
      }),
    );
    await inMemoryRepository.create(
      await makeTopicComment({
        topicId: new UniqueEntityId("topic-01"),
      }),
    );
    await inMemoryRepository.create(
      await makeTopicComment({
        topicId: new UniqueEntityId("topic-01"),
      }),
    );

    const topicComment = await sut.execute({
      topicId: "topic-01",
      page: 1,
    });

    assert.strictEqual(
      topicComment.isRight() && topicComment.value.length,
      3,
    );
  });

  void it("should be able to list paginated comments from a topic", async () => {
    for (let i = 1; i <= 22; i++) {
      await inMemoryRepository.create(
        await makeTopicComment({
          topicId: new UniqueEntityId("topic-01"),
        }),
      );
    }

    const topicComment = await sut.execute({
      topicId: "topic-01",
      page: 2,
    });

    assert.strictEqual(
      topicComment.isRight() && topicComment.value.length,
      2,
    );
  });
});
