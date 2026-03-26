import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeTopic } from "test/factories/make-topic";
import { InMemoryTopicAttachmentsRepository } from "test/repositories/in-memory-topic-attachments-repository";
import { InMemoryTopicCommentsRepository } from "test/repositories/in-memory-topic-comments-repository";
import { InMemoryTopicRepository } from "test/repositories/in-memory-topic-repository";
import { CommentOnTopicUseCase } from "./comment-on-topic";

let inMemoryRepository: InMemoryTopicRepository;
let inMemoryTopicCommentsRepository: InMemoryTopicCommentsRepository;
let inMemoryTopicAttachmentsRepository: InMemoryTopicAttachmentsRepository;
let sut: CommentOnTopicUseCase;

void describe("Comment on topic", () => {
  beforeEach(() => {
    inMemoryTopicAttachmentsRepository =
      new InMemoryTopicAttachmentsRepository();
    inMemoryRepository = new InMemoryTopicRepository(
      inMemoryTopicAttachmentsRepository,
    );
    inMemoryTopicCommentsRepository = new InMemoryTopicCommentsRepository();

    sut = new CommentOnTopicUseCase(
      inMemoryRepository,
      inMemoryTopicCommentsRepository,
    );
  });

  void it("should be able to comment on a topic", async () => {
    const topic = await makeTopic();

    await inMemoryRepository.create(topic);

    const comment = await sut.execute({
      topicId: topic.id.toString(),
      authorId: topic.authorId.toString(),
      content: "Test comment",
    });

    assert.strictEqual(comment.isRight(), true);
    assert.strictEqual(
      inMemoryTopicCommentsRepository.items[0]?.content,
      "Test comment",
    );
  });
});
