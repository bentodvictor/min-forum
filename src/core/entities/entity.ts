import { UniqueEntityId } from "./unique-entity-id";

export class Entity<T> {
  private _id: UniqueEntityId; // only accessed by the class
  protected props: T;

  get id(): UniqueEntityId {
    return this._id;
  }

  protected constructor(props: T, id?: UniqueEntityId) {
    this._id = id ?? new UniqueEntityId();
    this.props = props;
  }
}
