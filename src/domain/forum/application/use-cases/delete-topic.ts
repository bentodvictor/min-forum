import { left, right, type Either } from "@/core/either";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import type { TopicRepository } from "../repositories/topic-repository";

interface DeleteTopicUseCaseRequest {
  topicId: string;
  authorId: string;
}

type DeleteTopicUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  boolean
>;

export class DeleteTopicUseCase {
  constructor(private topicRepository: TopicRepository) {}

  async execute({
    topicId,
    authorId,
  }: DeleteTopicUseCaseRequest): Promise<DeleteTopicUseCaseResponse> {
    const topic = await this.topicRepository.findById(topicId);

    if (!topic) {
      return left(new ResourceNotFoundError());
    }

    if (authorId !== topic.authorId.toString()) {
      return left(new NotAllowedError());
    }

    await this.topicRepository.delete(topic);
    return right(true);
  }
}
