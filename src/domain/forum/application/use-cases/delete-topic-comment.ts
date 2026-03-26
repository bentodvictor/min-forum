import { left, right, type Either } from "@/core/either";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import type { TopicCommentsRepository } from "../repositories/topic-comments-repository";

interface DeleteTopicCommentUseCaseRequest {
  authorId: string;
  topicCommentId: string;
}

type DeleteTopicCommentUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  boolean
>;

export class DeleteTopicCommentUseCase {
  constructor(private topicCommentsRepository: TopicCommentsRepository) {}

  async execute({
    authorId,
    topicCommentId,
  }: DeleteTopicCommentUseCaseRequest): Promise<DeleteTopicCommentUseCaseResponse> {
    const topicComment =
      await this.topicCommentsRepository.findById(topicCommentId);

    if (!topicComment) return left(new ResourceNotFoundError());

    if (topicComment.authorId.toString() !== authorId)
      return left(new NotAllowedError());

    await this.topicCommentsRepository.delete(topicComment);

    return right(true);
  }
}
