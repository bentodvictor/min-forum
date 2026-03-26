import { InMemoryTopicRepository } from "@/../test/repositories/in-memory-topic-repository";
import assert from "node:assert";
import { beforeEach, describe, it } from "node:test";
import { makeTopic } from "test/factories/make-topic";
import { InMemoryTopicAttachmentsRepository } from "test/repositories/in-memory-topic-attachments-repository";
import { ListRecentTopicBySlugUseCase } from "./list-recent-topics";

let inMemoryRepository: InMemoryTopicRepository;
let inMemoryTopicAttachmentsRepository: InMemoryTopicAttachmentsRepository;
let sut: ListRecentTopicBySlugUseCase;

void describe("Get a topic by Slug", () => {
  beforeEach(() => {
    inMemoryTopicAttachmentsRepository =
      new InMemoryTopicAttachmentsRepository();
    inMemoryRepository = new InMemoryTopicRepository(
      inMemoryTopicAttachmentsRepository,
    );
    sut = new ListRecentTopicBySlugUseCase(inMemoryRepository);
  });

  void it("should be able to list recent topics", async () => {
    await inMemoryRepository.create(
      await makeTopic({ createdAt: new Date(2026, 0, 20) }),
    );
    await inMemoryRepository.create(
      await makeTopic({ createdAt: new Date(2026, 0, 18) }),
    );
    await inMemoryRepository.create(
      await makeTopic({ createdAt: new Date(2026, 0, 23) }),
    );

    const topics = await sut.execute({ page: 1 });

    assert.strictEqual(topics.isRight() && topics.value.length, 3);
    assert.deepStrictEqual(
      topics.isRight() && topics.value.map((q) => q.createdAt.getTime()),
      [
        new Date(2026, 0, 23).getTime(),
        new Date(2026, 0, 20).getTime(),
        new Date(2026, 0, 18).getTime(),
      ],
    );
  });

  void it("should be able to list paginated answers from a topic", async () => {
    for (let i = 1; i <= 22; i++) {
      await inMemoryRepository.create(await makeTopic());
    }

    const topics = await sut.execute({
      page: 2,
    });

    assert.strictEqual(topics.isRight() && topics.value.length, 2);
  });
});
