import type { PaginationParams } from "@/core/repositories/pagination-params";
import type { QuestionAttachmentRepository } from "@/domain/forum/application/repositories/question-attachment-repository";
import type { QuestionRepository } from "@/domain/forum/application/repositories/question-repository";
import type { Question } from "@/domain/forum/enterprise/entities/question";

export class InMemoryQuestionRepository implements QuestionRepository {
  public items: Question[] = [];
  private questionAttachmentRepository: QuestionAttachmentRepository;

  constructor(questionAttachmentRepository: QuestionAttachmentRepository) {
    this.questionAttachmentRepository = questionAttachmentRepository;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async findBySlug(slug: string): Promise<Question | null> {
    const question = this.items.find((x) => x.slug.value === slug);

    return question ?? null;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async create(question: Question): Promise<void> {
    this.items.push(question);
  }

  async delete(question: Question): Promise<void> {
    const itemIndex = this.items.findIndex((x) => x.id === question.id);

    this.items.splice(itemIndex, 1);

    await this.questionAttachmentRepository.delete(question.id.toString());
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async save(question: Question): Promise<void> {
    const itemIndex = this.items.findIndex((x) => x.id === question.id);

    this.items[itemIndex] = question;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async findById(id: string): Promise<Question | null> {
    const question = this.items.find((x) => x.id.toString() === id);

    return question ?? null;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async findManyRecent({ page }: PaginationParams): Promise<Question[] | null> {
    const questions = this.items
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice((page - 1) * 20, page * 20);

    return questions;
  }
}
