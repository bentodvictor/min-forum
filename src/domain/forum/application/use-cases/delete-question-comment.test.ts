import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeQuestionComment } from "test/factories/make-question-comment";
import { InMemoryQuestionCommentsRepository } from "test/repositories/in-memory-question-comments-repository";
import { DeleteQuestionCommentUseCase } from "./delete-question-comment";

let inMemoryQuestionCommentsRepository: InMemoryQuestionCommentsRepository;
let sut: DeleteQuestionCommentUseCase;

void describe("Delete a question comment", () => {
  beforeEach(() => {
    inMemoryQuestionCommentsRepository =
      new InMemoryQuestionCommentsRepository();

    sut = new DeleteQuestionCommentUseCase(inMemoryQuestionCommentsRepository);
  });

  void it("should be able to delete a comment on a question", async () => {
    const questionComment = await makeQuestionComment();

    await inMemoryQuestionCommentsRepository.create(questionComment);

    const deletedComment = await sut.execute({
      questionCommentId: questionComment.id.toString(),
      authorId: questionComment.authorId.toString(),
    });

    assert.strictEqual(deletedComment.isRight(), true);
  });
});
