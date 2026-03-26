import type { AnswerAttachment } from "../../enterprise/entities/answer-attachment";

export interface AnswerAttachmentRepository {
  findManyByAnswerId(answerId: string): Promise<AnswerAttachment[]>;
  delete(answerId: string): Promise<void>;
}
