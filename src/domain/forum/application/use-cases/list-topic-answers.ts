import { left, right, type Either } from "@/core/either";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import type { Answer } from "../../enterprise/entities/answer";
import type { AnswerRepository } from "../repositories/answer-repository";

interface ListTopicAnswerUseCaseRequest {
  topicId: string;
  page: number;
}

type ListTopicAnswerUseCaseResponse = Either<ResourceNotFoundError, Answer[]>;

export class ListTopicAnswerUseCase {
  constructor(private answerRepository: AnswerRepository) {}

  async execute({
    topicId,
    page,
  }: ListTopicAnswerUseCaseRequest): Promise<ListTopicAnswerUseCaseResponse> {
    const answers = await this.answerRepository.findManyByTopicId(topicId, {
      page,
    });

    if (!answers) return left(new ResourceNotFoundError());
    return right(answers);
  }
}
