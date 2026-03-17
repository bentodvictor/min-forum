import type { AnswerComment } from "../../enterprise/entities/answer-comment";
import type { AnswerCommentsRepository } from "../repositories/answer-comments-repository";

interface ListAnswerCommentsUseCaseRequest {
  answerId: string;
  page: number;
}

interface ListAnswerCommentsUseCaseResponse {
  answerComment: AnswerComment[];
}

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

    if (!answerComment) throw new Error("Comments not found");

    return { answerComment };
  }
}
