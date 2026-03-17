import type { PaginationParams } from "@/core/repositories/pagination-params";
import type { AnswerCommentsRepository } from "@/domain/forum/application/repositories/answer-comments-repository";
import type { AnswerComment } from "@/domain/forum/enterprise/entities/answer-comment";

export class InMemoryAnswerCommentsRepository implements AnswerCommentsRepository {
  public items: AnswerComment[] = [];

  // eslint-disable-next-line @typescript-eslint/require-await
  async create(answerComment: AnswerComment): Promise<void> {
    this.items.push(answerComment);
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async delete(answerComment: AnswerComment): Promise<void> {
    const itemIndex = this.items.findIndex((x) => x.id === answerComment.id);

    this.items.splice(itemIndex, 1);
  }
  // eslint-disable-next-line @typescript-eslint/require-await
  async findById(id: string): Promise<AnswerComment | null> {
    const answerComment = this.items.find((x) => x.id.toString() === id);

    return answerComment ?? null;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async findManyByAnswerId(
    answerId: string,
    { page }: PaginationParams,
  ): Promise<AnswerComment[]> {
    const answerComments = this.items
      .filter((item) => item.answerId.toString() === answerId)
      .slice((page - 1) * 20, page * 20);

    return answerComments;
  }
}
