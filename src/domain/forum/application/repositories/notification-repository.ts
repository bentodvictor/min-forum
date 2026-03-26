import type { Notification } from "@/domain/notification/enterprise/notification";

export interface NotificationRepository {
  create(notification: Notification): Promise<void>;
  save(notification: Notification): Promise<void>;
  findById(id: string): Promise<Notification | null>;
}
