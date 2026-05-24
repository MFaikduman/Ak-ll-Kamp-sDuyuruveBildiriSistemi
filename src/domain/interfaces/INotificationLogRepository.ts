import type { NotificationLog } from "../models/NotificationLog";

export interface INotificationLogRepository {
  getAll(): NotificationLog[];
  save(logs: NotificationLog[]): void;
  clear(): void;
}
