import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeTopicComment } from "test/factories/make-topic-comment";
import { InMemoryTopicCommentsRepository } from "test/repositories/in-memory-topic-comments-repository";
import { DeleteTopicCommentUseCase } from "./delete-topic-comment";

let inMemoryTopicCommentsRepository: InMemoryTopicCommentsRepository;
let sut: DeleteTopicCommentUseCase;

void describe("Delete a topic comment", () => {
  beforeEach(() => {
    inMemoryTopicCommentsRepository = new InMemoryTopicCommentsRepository();

    sut = new DeleteTopicCommentUseCase(inMemoryTopicCommentsRepository);
  });

  void it("should be able to delete a comment on a topic", async () => {
    const topicComment = await makeTopicComment();

    await inMemoryTopicCommentsRepository.create(topicComment);

    const deletedComment = await sut.execute({
      topicCommentId: topicComment.id.toString(),
      authorId: topicComment.authorId.toString(),
    });

    assert.strictEqual(deletedComment.isRight(), true);
  });
});
