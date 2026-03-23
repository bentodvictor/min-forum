import { left, right, type Either } from "@/core/either";
import type { Answer } from "../../enterprise/entities/answer";
import type { AnswerRepository } from "../repositories/answer-repository";
import { ResourceNotFoundError } from "./errors/resource-not-found-error";

interface ListQuestionAnswerUseCaseRequest {
  questionId: string;
  page: number;
}

type ListQuestionAnswerUseCaseResponse = Either<
  ResourceNotFoundError,
  Answer[]
>;

export class ListQuestionAnswerUseCase {
  constructor(private answerRepository: AnswerRepository) {}

  async execute({
    questionId,
    page,
  }: ListQuestionAnswerUseCaseRequest): Promise<ListQuestionAnswerUseCaseResponse> {
    const answers = await this.answerRepository.findManyByQuestionId(
      questionId,
      {
        page,
      },
    );

    if (!answers) return left(new ResourceNotFoundError());
    return right(answers);
  }
}
