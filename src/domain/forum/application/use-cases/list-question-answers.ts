import type { Answer } from "../../enterprise/entities/answer";
import type { AnswerRepository } from "../repositories/answer-repository";

interface ListQuestionAnswerUseCaseRequest {
  questionId: string;
  page: number;
}

interface ListQuestionAnswerUseCaseResponse {
  answers: Answer[];
}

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

    if (!answers) throw new Error("Answers not found");

    return { answers };
  }
}
