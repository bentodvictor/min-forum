import { describe, it } from "node:test";
import { AggregateRoot } from "../entities/aggregate-root";
import type { UniqueEntityId } from "../entities/unique-entity-id";
import type { DomainEvent } from "./domain-event";
import { DomainEvents, type DomainEventCallback } from "./domain-events";
import assert from "node:assert";

// Represents the event structure
class CustomAggregateCreated implements DomainEvent {
  public ocurredAt: Date;
  private aggregate: CustomAggregate;

  constructor(aggregate: CustomAggregate) {
    this.ocurredAt = new Date();
    this.aggregate = aggregate;
  }

  getAggregateId(): UniqueEntityId {
    return this.aggregate.id;
  }
}

// Class responsible to add events in the list
class CustomAggregate extends AggregateRoot<unknown> {
  static create() {
    const aggregate = new CustomAggregate(null);

    aggregate.addDomainEvents(new CustomAggregateCreated(aggregate));

    return aggregate;
  }
}

void describe("Domain events", () => {
  void it("should be able to dispatch and listen to events", () => {
    // manual spy
    let called = false;
    let calledWithEvent: unknown;
    const spyListener = (event: unknown) => {
      called = true;
      calledWithEvent = event;
    };

    DomainEvents.register(spyListener, CustomAggregateCreated.name);

    const aggregate = CustomAggregate.create(); // This event was registered

    assert.equal(aggregate.domainEvents.length, 1);

    DomainEvents.dispatchEventsForAggregate(aggregate.id);

    assert.equal(called, true);
    assert.ok(
      calledWithEvent instanceof CustomAggregateCreated
    );
  });
});
