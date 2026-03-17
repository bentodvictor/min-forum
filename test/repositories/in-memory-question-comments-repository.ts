import type { PaginationParams } from "@/core/repositories/pagination-params";
import type { QuestionCommentsRepository } from "@/domain/forum/application/repositories/question-comments-repository";
import type { QuestionComment } from "@/domain/forum/enterprise/entities/question-comment";

export class InMemoryQuestionCommentsRepository implements QuestionCommentsRepository {
  public items: QuestionComment[] = [];

  // eslint-disable-next-line @typescript-eslint/require-await
  async create(questionComment: QuestionComment): Promise<void> {
    this.items.push(questionComment);
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async delete(questionComment: QuestionComment): Promise<void> {
    const itemIndex = this.items.findIndex((x) => x.id === questionComment.id);

    this.items.splice(itemIndex, 1);
  }
  // eslint-disable-next-line @typescript-eslint/require-await
  async findById(id: string): Promise<QuestionComment | null> {
    const questionComment = this.items.find((x) => x.id.toString() === id);

    return questionComment ?? null;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async findManyByQuestionId(
    questionId: string,
    { page }: PaginationParams,
  ): Promise<QuestionComment[]> {
    const questionComments = this.items
      .filter((item) => item.questionId.toString() === questionId)
      .slice((page - 1) * 20, page * 20);

    return questionComments;
  }
}
