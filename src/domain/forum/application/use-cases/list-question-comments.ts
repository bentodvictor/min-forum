import { left, right, type Either } from "@/core/either";
import type { QuestionComment } from "../../enterprise/entities/question-comment";
import type { QuestionCommentsRepository } from "../repositories/question-comments-repository";
import { ResourceNotFoundError } from "./errors/resource-not-found-error";

interface ListQuestionCommentsUseCaseRequest {
  questionId: string;
  page: number;
}

type ListQuestionCommentsUseCaseResponse = Either<
  ResourceNotFoundError,
  QuestionComment[]
>;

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

    if (!questionComment) return left(new ResourceNotFoundError());

    return right(questionComment);
  }
}
