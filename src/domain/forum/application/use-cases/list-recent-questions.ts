import type { Question } from "../../enterprise/entities/question";
import type { QuestionRepository } from "../repositories/question-repository";

interface ListRecentQuestionBySlugUseCaseRequest {
  page: number;
}

interface ListRecentQuestionBySlugUseCaseResponse {
  questions: Question[];
}

export class ListRecentQuestionBySlugUseCase {
  constructor(private questionRepository: QuestionRepository) {}

  async execute({
    page,
  }: ListRecentQuestionBySlugUseCaseRequest): Promise<ListRecentQuestionBySlugUseCaseResponse> {
    const questions = await this.questionRepository.findManyRecent({ page });

    if (!questions) throw new Error("Question not found");

    return { questions };
  }
}
