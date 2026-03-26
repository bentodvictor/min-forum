import { left, right, type Either } from "@/core/either";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import type { TopicComment } from "../../enterprise/entities/topic-comment";
import type { TopicCommentsRepository } from "../repositories/topic-comments-repository";

interface ListTopicCommentsUseCaseRequest {
  topicId: string;
  page: number;
}

type ListTopicCommentsUseCaseResponse = Either<
  ResourceNotFoundError,
  TopicComment[]
>;

export class ListTopicCommentsUseCase {
  constructor(private topicCommentsRepository: TopicCommentsRepository) {}

  async execute({
    topicId,
    page,
  }: ListTopicCommentsUseCaseRequest): Promise<ListTopicCommentsUseCaseResponse> {
    const topicComment = await this.topicCommentsRepository.findManyByTopicId(
      topicId,
      {
        page,
      },
    );

    if (!topicComment) return left(new ResourceNotFoundError());

    return right(topicComment);
  }
}
