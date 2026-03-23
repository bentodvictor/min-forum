import { left, right, type Either } from "@/core/either";
import type { Question } from "../../enterprise/entities/question";
import type { QuestionRepository } from "../repositories/question-repository";
import { ResourceNotFoundError } from "./errors/resource-not-found-error";

interface ListRecentQuestionBySlugUseCaseRequest {
  page: number;
}

type ListRecentQuestionBySlugUseCaseResponse = Either<
  ResourceNotFoundError,
  Question[]
>;

export class ListRecentQuestionBySlugUseCase {
  constructor(private questionRepository: QuestionRepository) {}

  async execute({
    page,
  }: ListRecentQuestionBySlugUseCaseRequest): Promise<ListRecentQuestionBySlugUseCaseResponse> {
    const questions = await this.questionRepository.findManyRecent({ page });

    if (!questions) return left(new ResourceNotFoundError());

    return right(questions);
  }
}
