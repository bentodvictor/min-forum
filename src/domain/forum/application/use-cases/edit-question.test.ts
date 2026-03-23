import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeQuestion } from "test/factories/make-question";
import { InMemoryQuestionRepository } from "../../../../../test/repositories/in-memory-question-repository";
import { EditQuestionUseCase } from "./edit-question";

let inMemoryRepository: InMemoryQuestionRepository;
let sut: EditQuestionUseCase;

void describe("Edit question", () => {
  beforeEach(() => {
    inMemoryRepository = new InMemoryQuestionRepository();
    sut = new EditQuestionUseCase(inMemoryRepository);
  });

  void it("should be able to edit a question", async () => {
    const createdQuestion = await makeQuestion(
      {
        authorId: new UniqueEntityId("author-1"),
      },
      new UniqueEntityId("question-1"),
    );

    await inMemoryRepository.create(createdQuestion);

    const editedQuestion = await sut.execute({
      questionId: createdQuestion.id.toValue(),
      authorId: "author-1",
      content: "changed content",
      title: "changed title",
    });

    assert.strictEqual(editedQuestion.isRight(), true);
  });

  void it("should not be able to edit a question from another user", async () => {
    const createdQuestion = await makeQuestion(
      {
        authorId: new UniqueEntityId("author-1"),
      },
      new UniqueEntityId("question-1"),
    );

    await inMemoryRepository.create(createdQuestion);

    const result = await sut.execute({
      questionId: createdQuestion.id.toValue(),
      authorId: "author-2",
      content: "changed content",
      title: "changed title",
    });

    assert.strictEqual(result.isLeft(), true);
  });
});
