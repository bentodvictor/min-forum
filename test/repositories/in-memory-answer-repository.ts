import type { PaginationParams } from "@/core/repositories/pagination-params";
import type { AnswerRepository } from "@/domain/forum/application/repositories/answer-repository";
import type { Answer } from "@/domain/forum/enterprise/entities/answer";

export class InMemoryAnswerRepository implements AnswerRepository {
  public items: Answer[] = [];

  // eslint-disable-next-line @typescript-eslint/require-await
  async create(answer: Answer): Promise<void> {
    this.items.push(answer);
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async delete(answer: Answer): Promise<void> {
    const itemIndex = this.items.findIndex((x) => x.id === answer.id);

    this.items.splice(itemIndex, 1);
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async save(answer: Answer): Promise<void> {
    const itemIndex = this.items.findIndex((x) => x.id === answer.id);

    this.items[itemIndex] = answer;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async findById(id: string): Promise<Answer | null> {
    const answer = this.items.find((x) => x.id.toString() === id);

    return answer ?? null;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async findManyByQuestionId(
    questionId: string,
    { page }: PaginationParams,
  ): Promise<Answer[] | null> {
    const answers = this.items
      .filter((item) => item.questionId.toString() === questionId)
      .slice((page - 1) * 20, page * 20);

    return answers ?? null;
  }
}
