import type { Question } from "../../enterprise/entities/question";
import type { AnswerRepository } from "../repositories/answer-repository";
import type { QuestionRepository } from "../repositories/question-repository";

interface ChooseBestAnswerUseCaseRequest {
  answerId: string;
  authorId: string;
}

interface ChooseBestAnswerUseCaseResponse {
  question: Question;
}

export class ChooseBestAnswerUseCase {
  constructor(
    private answerRepository: AnswerRepository,
    private questionRepository: QuestionRepository,
  ) {}

  async execute({
    answerId,
    authorId,
  }: ChooseBestAnswerUseCaseRequest): Promise<ChooseBestAnswerUseCaseResponse> {
    const answer = await this.answerRepository.findById(answerId);

    if (!answer) {
      throw new Error("Answer not found.");
    }

    const question = await this.questionRepository.findById(
      answer.questionId.toString(),
    );

    if (!question) {
      throw new Error("Answer not found.");
    }

    if (authorId !== question.authorId.toString()) {
      throw new Error("Now allowed.");
    }

    question.bestAnswerId = answer.id;

    await this.questionRepository.save(question);

    return { question };
  }
}
