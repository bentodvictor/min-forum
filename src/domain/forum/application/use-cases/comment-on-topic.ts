import { left, right, type Either } from "@/core/either";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { TopicComment } from "../../enterprise/entities/topic-comment";
import type { TopicCommentsRepository } from "../repositories/topic-comments-repository";
import type { TopicRepository } from "../repositories/topic-repository";

interface CommentOnTopicUseCaseRequest {
  authorId: string;
  topicId: string;
  content: string;
}

type CommentOnTopicUseCaseResponse = Either<
  ResourceNotFoundError,
  TopicComment
>;

export class CommentOnTopicUseCase {
  constructor(
    private topicRepository: TopicRepository,
    private topicCommentsRepository: TopicCommentsRepository,
  ) {}

  async execute({
    authorId,
    topicId,
    content,
  }: CommentOnTopicUseCaseRequest): Promise<CommentOnTopicUseCaseResponse> {
    const topic = await this.topicRepository.findById(topicId);

    if (!topic) return left(new ResourceNotFoundError());

    const topicComment = TopicComment.create({
      authorId: new UniqueEntityId(authorId),
      topicId: new UniqueEntityId(topicId),
      content,
    });

    await this.topicCommentsRepository.create(topicComment);

    return right(topicComment);
  }
}
