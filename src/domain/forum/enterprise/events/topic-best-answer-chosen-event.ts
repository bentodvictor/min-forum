import type { UniqueEntityId } from "@/core/entities/unique-entity-id";
import type { DomainEvent } from "@/core/events/domain-event";
import type { Topic } from "../entities/topic";

export class TopicBestAnswerChosenEvent implements DomainEvent {
  public ocurredAt: Date;
  public topic: Topic;
  public bestAnswerId: UniqueEntityId;

  constructor(topic: Topic, bestAnswerId: UniqueEntityId) {
    this.topic = topic;
    this.bestAnswerId = bestAnswerId;
    this.ocurredAt = new Date();
  }

  getAggregateId(): UniqueEntityId {
    return this.topic.id;
  }
}
