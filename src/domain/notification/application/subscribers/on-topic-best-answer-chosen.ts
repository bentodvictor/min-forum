import { DomainEvents } from "@/core/events/domain-events";
import type { EventHandler } from "@/core/events/event-handler";
import type { AnswerRepository } from "@/domain/forum/application/repositories/answer-repository";
import { TopicBestAnswerChosenEvent } from "@/domain/forum/enterprise/events/topic-best-answer-chosen-event";
import type { NotificationUseCase } from "../use-cases/send-notification";

export class OnAnswerCreated implements EventHandler {
  constructor(
    private answerRepository: AnswerRepository,
    private sendNotification: NotificationUseCase,
  ) {
    this.setupSubscriptions();
  }

  setupSubscriptions(): void {
    DomainEvents.register(
      this.sendTopicBestAnswerNotification.bind(this),
      TopicBestAnswerChosenEvent.name,
    );
  }

  // Events
  private async sendTopicBestAnswerNotification({
    topic,
    bestAnswerId,
  }: TopicBestAnswerChosenEvent) {
    const answer = await this.answerRepository.findById(
      bestAnswerId.toString(),
    );

    if (answer) {
      const topicTitle = topic.title.substring(0, 20).concat("...");
      await this.sendNotification.execute({
        recipientId: answer?.authorId?.toString(),
        title: "Your answer was chosen!",
        content: `The answer you submitted in ${topicTitle} was chosen by the author.`,
      });
    }
  }
}
