import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Question } from "../../enterprise/entities/question";
import type { QuestionRepository } from "../repositories/question-repository";
import { right, type Either } from "@/core/either";

interface QuestionUseCaseRequest {
  authorId: string;
  title: string;
  content: string;
}

type QuestionUseCaseResponse = Either<unknown, Question>;

export class QuestionUseCase {
  constructor(private questionRepository: QuestionRepository) {}

  async execute({
    authorId,
    title,
    content,
  }: QuestionUseCaseRequest): Promise<QuestionUseCaseResponse> {
    const question = Question.create({
      authorId: new UniqueEntityId(authorId),
      title,
      content,
    });
    await this.questionRepository.create(question);

    return right(question);
  }
}
