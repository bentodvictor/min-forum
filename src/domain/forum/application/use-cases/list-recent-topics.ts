import { left, right, type Either } from "@/core/either";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import type { Topic } from "../../enterprise/entities/topic";
import type { TopicRepository } from "../repositories/topic-repository";

interface ListRecentTopicBySlugUseCaseRequest {
  page: number;
}

type ListRecentTopicBySlugUseCaseResponse = Either<
  ResourceNotFoundError,
  Topic[]
>;

export class ListRecentTopicBySlugUseCase {
  constructor(private topicRepository: TopicRepository) {}

  async execute({
    page,
  }: ListRecentTopicBySlugUseCaseRequest): Promise<ListRecentTopicBySlugUseCaseResponse> {
    const topics = await this.topicRepository.findManyRecent({ page });

    if (!topics) return left(new ResourceNotFoundError());

    return right(topics);
  }
}
