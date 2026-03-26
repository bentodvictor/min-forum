import { DomainEvents } from "@/core/events/domain-events";
import type { EventHandler } from "@/core/events/event-handler";
import type { TopicRepository } from "@/domain/forum/application/repositories/topic-repository";
import { AnswerCreatedEvent } from "@/domain/forum/enterprise/events/answer-created-event";
import type { NotificationUseCase } from "../use-cases/send-notification";

export class OnAnswerCreated implements EventHandler {
  constructor(
    private topicRepository: TopicRepository,
    private sendNotification: NotificationUseCase,
  ) {
    this.setupSubscriptions();
  }

  setupSubscriptions(): void {
    DomainEvents.register(
      this.sendNewAnswerNotification.bind(this),
      AnswerCreatedEvent.name,
    );
  }

  // Events
  private async sendNewAnswerNotification({ answer }: AnswerCreatedEvent) {
    const topic = await this.topicRepository.findById(
      answer.topicId.toString(),
    );
    if (topic) {
      await this.sendNotification.execute({
        recipientId: topic?.authorId?.toString(),
        title: "New answer in " + topic?.title.substring(0, 40).concat("..."),
        content: answer.excerpt,
      });
    }
  }
}
