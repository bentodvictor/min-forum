import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeQuestion } from "test/factories/make-question";
import { InMemoryQuestionCommentsRepository } from "test/repositories/in-memory-question-comments-repository";
import { InMemoryQuestionRepository } from "test/repositories/in-memory-question-repository";
import { CommentOnQuestionUseCase } from "./comment-on-question";

let inMemoryRepository: InMemoryQuestionRepository;
let inMemoryQuestionCommentsRepository: InMemoryQuestionCommentsRepository;
let sut: CommentOnQuestionUseCase;

void describe("Comment on question", () => {
  beforeEach(() => {
    inMemoryRepository = new InMemoryQuestionRepository();
    inMemoryQuestionCommentsRepository =
      new InMemoryQuestionCommentsRepository();

    sut = new CommentOnQuestionUseCase(
      inMemoryRepository,
      inMemoryQuestionCommentsRepository,
    );
  });

  void it("should be able to comment on a question", async () => {
    const question = await makeQuestion();

    await inMemoryRepository.create(question);

    const comment = await sut.execute({
      questionId: question.id.toString(),
      authorId: question.authorId.toString(),
      content: "Test comment",
    });

    assert.strictEqual(comment.isRight(), true);
    assert.strictEqual(
      inMemoryQuestionCommentsRepository.items[0]?.content,
      "Test comment",
    );
  });
});
