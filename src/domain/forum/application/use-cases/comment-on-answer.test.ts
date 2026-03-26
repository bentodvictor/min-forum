import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeAnswer } from "test/factories/make-answer";
import { InMemoryAnswerCommentsRepository } from "test/repositories/in-memory-answer-comments-repository";
import { InMemoryAnswerRepository } from "test/repositories/in-memory-answer-repository";
import { CommentOnAnswerUseCase } from "./comment-on-answer";
import { InMemoryAnswerAttachmentsRepository } from "@/../test/repositories/in-memory-answer-attachments-repository";

let inMemoryRepository: InMemoryAnswerRepository;
let inMemoryAnswerCommentsRepository: InMemoryAnswerCommentsRepository;
let inMemoryAnswerAttachmentsRepository: InMemoryAnswerAttachmentsRepository;
let sut: CommentOnAnswerUseCase;

void describe("Comment on answer", () => {
  beforeEach(() => {
    inMemoryAnswerAttachmentsRepository =
      new InMemoryAnswerAttachmentsRepository();
    inMemoryRepository = new InMemoryAnswerRepository(
      inMemoryAnswerAttachmentsRepository,
    );
    inMemoryAnswerCommentsRepository = new InMemoryAnswerCommentsRepository();

    sut = new CommentOnAnswerUseCase(
      inMemoryRepository,
      inMemoryAnswerCommentsRepository,
    );
  });

  void it("should be able to comment on a answer", async () => {
    const answer = await makeAnswer();

    await inMemoryRepository.create(answer);

    const comment = await sut.execute({
      answerId: answer.id.toString(),
      authorId: answer.authorId.toString(),
      content: "Test comment",
    });

    assert.strictEqual(comment.isRight(), true);
    assert.strictEqual(
      inMemoryAnswerCommentsRepository.items[0]?.content,
      "Test comment",
    );
  });
});
