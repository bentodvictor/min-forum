import { right, type Either } from "@/core/either";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { Topic } from "../../enterprise/entities/topic";
import { TopicAttachment } from "../../enterprise/entities/topic-attachment";
import { TopicAttachmentList } from "../../enterprise/entities/topic-attachment-list";
import type { TopicRepository } from "../repositories/topic-repository";

interface TopicUseCaseRequest {
  authorId: string;
  title: string;
  content: string;
  attachmentsIds: string[];
}

type TopicUseCaseResponse = Either<unknown, Topic>;

export class TopicUseCase {
  constructor(private topicRepository: TopicRepository) {}

  async execute({
    authorId,
    title,
    content,
    attachmentsIds,
  }: TopicUseCaseRequest): Promise<TopicUseCaseResponse> {
    const topic = Topic.create({
      authorId: new UniqueEntityId(authorId),
      title,
      content,
    });

    const topicAttachments = attachmentsIds.map((attachmentId) => {
      return TopicAttachment.create({
        attachmentId: new UniqueEntityId(attachmentId),
        topicId: topic.id,
      });
    });

    topic.attachments = new TopicAttachmentList(topicAttachments);

    await this.topicRepository.create(topic);

    return right(topic);
  }
}
