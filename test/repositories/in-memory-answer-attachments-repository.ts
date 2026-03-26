import type { AnswerAttachmentRepository } from "@/domain/forum/application/repositories/answer-attachment-repository";
import type { AnswerAttachment } from "@/domain/forum/enterprise/entities/answer-attachment";

export class InMemoryAnswerAttachmentsRepository implements AnswerAttachmentRepository {
  public items: AnswerAttachment[] = [];

  // eslint-disable-next-line @typescript-eslint/require-await
  async findManyByAnswerId(answerId: string): Promise<AnswerAttachment[]> {
    const answerAttachments = this.items.filter(
      (item) => item.answerId.toString() === answerId,
    );

    return answerAttachments;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async delete(answerId: string): Promise<void> {
    this.items = this.items.filter(
      (item) => item.answerId.toString() !== answerId,
    );
  }
}
