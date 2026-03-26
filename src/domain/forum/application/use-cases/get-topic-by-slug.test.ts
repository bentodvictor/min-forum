import { InMemoryTopicRepository } from "@/../test/repositories/in-memory-topic-repository";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { InMemoryTopicAttachmentsRepository } from "test/repositories/in-memory-topic-attachments-repository";
import { Topic } from "../../enterprise/entities/topic";
import { Slug } from "../../enterprise/entities/value-objects/slug";
import { GetTopicBySlugUseCase } from "./get-topic-by-slug";

let inMemoryRepository: InMemoryTopicRepository;
let inMemoryTopicAttachmentsRepository: InMemoryTopicAttachmentsRepository;
let sut: GetTopicBySlugUseCase;

void describe("Get a topic by Slug", () => {
  beforeEach(() => {
    inMemoryTopicAttachmentsRepository =
      new InMemoryTopicAttachmentsRepository();
    inMemoryRepository = new InMemoryTopicRepository(
      inMemoryTopicAttachmentsRepository,
    );
    sut = new GetTopicBySlugUseCase(inMemoryRepository);
  });

  void it("should be able to get a topic by slug", async () => {
    const createdTopic = Topic.create({
      authorId: new UniqueEntityId(),
      content: "Test Content",
      title: "Test Title",
      slug: Slug.create("example-slug"),
    });

    await inMemoryRepository.create(createdTopic);

    const topic = await sut.execute({ slug: "example-slug" });

    assert.strictEqual(topic.isRight(), true);
  });
});
