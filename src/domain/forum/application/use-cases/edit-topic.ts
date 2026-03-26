import { left, right, type Either } from "@/core/either";
import { UniqueEntityId } from "@/core/entities/unique-entity-id";
import { NotAllowedError } from "@/core/errors/errors/not-allowed-error";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import type { Topic } from "../../enterprise/entities/topic";
import { TopicAttachment } from "../../enterprise/entities/topic-attachment";
import { TopicAttachmentList } from "../../enterprise/entities/topic-attachment-list";
import type { TopicAttachmentRepository } from "../repositories/topic-attachment-repository";
import type { TopicRepository } from "../repositories/topic-repository";

interface EditTopicUseCaseRequest {
  topicId: string;
  authorId: string;
  title: string;
  content: string;
  attachmentsIds: string[];
}

type EditTopicUseCaseResponse = Either<
  ResourceNotFoundError | NotAllowedError,
  Topic
>;

export class EditTopicUseCase {
  constructor(
    private topicRepository: TopicRepository,
    private topicAttachmentRepository: TopicAttachmentRepository,
  ) {}

  async execute({
    topicId,
    authorId,
    title,
    content,
    attachmentsIds,
  }: EditTopicUseCaseRequest): Promise<EditTopicUseCaseResponse> {
    const topic = await this.topicRepository.findById(topicId);

    if (!topic) return left(new ResourceNotFoundError());

    if (authorId !== topic.authorId.toString())
      return left(new NotAllowedError());

    const currentTopicAttachments =
      await this.topicAttachmentRepository.findManyByTopicId(topicId);

    const topicAttachmentList = new TopicAttachmentList(
      currentTopicAttachments,
    );

    const topicAttachments = attachmentsIds.map((attachmentId) => {
      return TopicAttachment.create({
        attachmentId: new UniqueEntityId(attachmentId),
        topicId: topic.id,
      });
    });

    topicAttachmentList.update(topicAttachments);

    topic.title = title;
    topic.content = content;
    topic.attachments = topicAttachmentList;

    await this.topicRepository.save(topic);

    return right(topic);
  }
}
