import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { InMemoryQuestionRepository } from "../../../../../test/repositories/in-memory-question-repository";
import { Question } from "../../enterprise/entities/question";
import { Slug } from "../../enterprise/entities/value-objects/slug";
import { GetQuestionBySlugUseCase } from "./get-question-by-slug";

let inMemoryRepository: InMemoryQuestionRepository;
let sut: GetQuestionBySlugUseCase;

void describe("Get a question by Slug", () => {
  beforeEach(() => {
    inMemoryRepository = new InMemoryQuestionRepository();
    sut = new GetQuestionBySlugUseCase(inMemoryRepository);
  });

  void it("should be able to get a question by slug", async () => {
    const createdQuestion = Question.create({
      authorId: new UniqueEntityId(),
      content: "Test Content",
      title: "Test Title",
      slug: Slug.create("example-slug"),
    });

    await inMemoryRepository.create(createdQuestion);

    const { question } = await sut.execute({ slug: "example-slug" });

    assert.strictEqual(question.content, "Test Content");
  });
});
