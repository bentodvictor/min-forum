import { left, right, type Either } from "@/core/either";
import type { AnswerComment } from "../../enterprise/entities/answer-comment";
import type { AnswerCommentsRepository } from "../repositories/answer-comments-repository";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";

interface ListAnswerCommentsUseCaseRequest {
  answerId: string;
  page: number;
}

type ListAnswerCommentsUseCaseResponse = Either<
  ResourceNotFoundError,
  AnswerComment[]
>;

export class ListAnswerCommentsUseCase {
  constructor(private answerCommentsRepository: AnswerCommentsRepository) {}

  async execute({
    answerId,
    page,
  }: ListAnswerCommentsUseCaseRequest): Promise<ListAnswerCommentsUseCaseResponse> {
    const answerComment =
      await this.answerCommentsRepository.findManyByAnswerId(answerId, {
        page,
      });

    if (!answerComment) return left(new ResourceNotFoundError());

    return right(answerComment);
  }
}
