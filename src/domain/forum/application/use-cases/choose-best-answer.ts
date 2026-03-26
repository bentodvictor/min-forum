import { left, right, type Either } from "@/core/either";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import type { Answer } from "../../enterprise/entities/answer";
import type { AnswerRepository } from "../repositories/answer-repository";
import type { TopicRepository } from "../repositories/topic-repository";

interface ChooseBestAnswerUseCaseRequest {
  answerId: string;
  authorId: string;
}

type ChooseBestAnswerUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  Answer
>;

export class ChooseBestAnswerUseCase {
  constructor(
    private answerRepository: AnswerRepository,
    private topicRepository: TopicRepository,
  ) {}

  async execute({
    answerId,
    authorId,
  }: ChooseBestAnswerUseCaseRequest): Promise<ChooseBestAnswerUseCaseResponse> {
    const answer = await this.answerRepository.findById(answerId);

    if (!answer) {
      return left(new NotAllowedError());
    }

    const topic = await this.topicRepository.findById(
      answer.topicId.toString(),
    );

    if (!topic) {
      return left(new ResourceNotFoundError());
    }

    if (authorId !== topic.authorId.toString()) {
      return left(new NotAllowedError());
    }

    topic.bestAnswerId = answer.id;

    await this.topicRepository.save(topic);

    return right(answer);
  }
}
