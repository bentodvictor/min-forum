import type { NotificationRepository } from "@/domain/forum/application/repositories/notification-repository";
import type { Notification } from "@/domain/notification/enterprise/notification";

export class InMemoryNotificationsRepository implements NotificationRepository {
  public items: Notification[] = [];

  // eslint-disable-next-line @typescript-eslint/require-await
  async create(notification: Notification): Promise<void> {
    this.items.push(notification);
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async findById(id: string): Promise<Notification | null> {
    const notification = this.items.find((item) => item.id.toString() === id);

    return notification ?? null;
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  async save(notification: Notification) {
    const itemIndex = this.items.findIndex(
      (item) => item.id === notification.id,
    );

    this.items[itemIndex] = notification;
  }
}
