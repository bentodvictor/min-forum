import type { QuestionComment } from "../../enterprise/entities/question-comment";
import type { QuestionCommentsRepository } from "../repositories/question-comments-repository";

interface ListQuestionCommentsUseCaseRequest {
  questionId: string;
  page: number;
}

interface ListQuestionCommentsUseCaseResponse {
  questionComment: QuestionComment[];
}

export class ListQuestionCommentsUseCase {
  constructor(private questionCommentsRepository: QuestionCommentsRepository) {}

  async execute({
    questionId,
    page,
  }: ListQuestionCommentsUseCaseRequest): Promise<ListQuestionCommentsUseCaseResponse> {
    const questionComment =
      await this.questionCommentsRepository.findManyByQuestionId(questionId, {
        page,
      });

    if (!questionComment) throw new Error("Comments not found");

    return { questionComment };
  }
}
