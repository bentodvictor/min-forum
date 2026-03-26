import type { AggregateRoot } from "../entities/aggregate-root";
import type { UniqueEntityId } from "../entities/unique-entity-id";
import type { DomainEvent } from "./domain-event";

export type DomainEventCallback = (event: unknown) => void;

export class DomainEvents {
  private static handlerMap: Record<string, DomainEventCallback[]> = {};
  private static markedAggergates: AggregateRoot<unknown>[] = [];

  public static markAggregateForDispatch(aggregate: AggregateRoot<unknown>) {
    const aggregateFound = !!this.findMarkedAggregateById(aggregate.id);

    if (!aggregateFound) this.markedAggergates.push(aggregate);
  }

  private static dispatchAggregateEvents(aggregate: AggregateRoot<unknown>) {
    aggregate.domainEvents.forEach((event: DomainEvent) =>
      this.dispatch(event),
    );
  }

  private static removeAggregateFromMarkedDispatchList(
    aggregate: AggregateRoot<unknown>,
  ) {
    const indes = this.markedAggergates.findIndex((x) => x.equals(aggregate));

    this.markedAggergates.splice(indes, 1);
  }

  private static findMarkedAggregateById(
    id: UniqueEntityId,
  ): AggregateRoot<unknown> | undefined {
    return this.markedAggergates.find((aggregate) => aggregate.id.equals(id));
  }

  public static dispatchEventsForAggregate(id: UniqueEntityId) {
    const aggregate = this.findMarkedAggregateById(id);

    if (aggregate) {
      this.dispatchAggregateEvents(aggregate);
      aggregate.clearEvents();
      this.removeAggregateFromMarkedDispatchList(aggregate);
    }
  }

  public static register(
    callback: DomainEventCallback,
    eventClassName: string,
  ) {
    (this.handlerMap[eventClassName] ??= []).push(callback);
  }

  public static clearHandlers() {
    this.handlerMap = {};
  }

  public static clearMarkedAggregates() {
    this.markedAggergates = [];
  }

  private static dispatch(event: DomainEvent) {
    const eventClassName: string = event.constructor.name;

    const isEventRegistered = eventClassName in this.handlerMap;

    if (isEventRegistered) {
      const handlers = this.handlerMap[eventClassName] ?? [];

      for (const handler of handlers) {
        handler(event);
      }
    }
  }
}
