import { left, right, type Either } from "@/core/either";
import type { NotAllowedError } from "@/core/errors/errors/not-allowed-error";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import type { Topic } from "../../enterprise/entities/topic";
import type { TopicRepository } from "../repositories/topic-repository";

interface GetTopicBySlugUseCaseRequest {
  slug: string;
}

type GetTopicBySlugUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  Topic
>;

export class GetTopicBySlugUseCase {
  constructor(private topicRepository: TopicRepository) {}

  async execute({
    slug,
  }: GetTopicBySlugUseCaseRequest): Promise<GetTopicBySlugUseCaseResponse> {
    const topic = await this.topicRepository.findBySlug(slug);

    if (!topic) return left(new ResourceNotFoundError());

    return right(topic);
  }
}
