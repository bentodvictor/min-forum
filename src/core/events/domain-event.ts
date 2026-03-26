import type { UniqueEntityId } from "../entities/unique-entity-id";

// Domain event structure
export interface DomainEvent {
  ocurredAt: Date;
  getAggregateId(): UniqueEntityId;
}
