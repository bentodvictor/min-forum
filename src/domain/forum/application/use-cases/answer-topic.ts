import type { Either } from "@/core/either";
import { right } from "@/core/either";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Answer } from "../../enterprise/entities/answer";
import { AnswerAttachment } from "../../enterprise/entities/answer-attachment";
import { AnswerAttachmentList } from "../../enterprise/entities/answer-attachment-list";
import type { AnswerRepository } from "../repositories/answer-repository";

interface AnswerTopicUseCaseRequest {
  instructorId: string;
  topicId: string;
  content: string;
  attachmentIds: string[];
}

type AnswerTopicUseCaseResponse = Either<unknown, Answer>;

export class AnswerTopicUseCase {
  constructor(private answerRepository: AnswerRepository) {}

  async execute({
    instructorId,
    topicId,
    content,
    attachmentIds,
  }: AnswerTopicUseCaseRequest): Promise<AnswerTopicUseCaseResponse> {
    const answer = Answer.create({
      authorId: new UniqueEntityId(instructorId),
      topicId: new UniqueEntityId(topicId),
      content,
    });

    const answerAttachments = attachmentIds.map((attachmentId) => {
      return AnswerAttachment.create({
        attachmentId: new UniqueEntityId(attachmentId),
        answerId: answer.id,
      });
    });

    answer.attachments = new AnswerAttachmentList(answerAttachments);

    await this.answerRepository.create(answer);

    return right(answer);
  }
}
