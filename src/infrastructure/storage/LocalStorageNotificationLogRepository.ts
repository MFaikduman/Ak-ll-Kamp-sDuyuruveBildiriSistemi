import type { INotificationLogRepository } from "../../domain/interfaces/INotificationLogRepository";
import type { NotificationLog } from "../../domain/models/NotificationLog";

const STORAGE_KEY = "smart-campus-notification-logs";

export class LocalStorageNotificationLogRepository implements INotificationLogRepository {
  getAll(): NotificationLog[] {
    if (!this.isLocalStorageAvailable()) {
      return [];
    }

    const rawLogs = window.localStorage.getItem(STORAGE_KEY);

    if (!rawLogs) {
      return [];
    }

    try {
      return JSON.parse(rawLogs) as NotificationLog[];
    } catch {
      return [];
    }
  }

  save(logs: NotificationLog[]): void {
    if (this.isLocalStorageAvailable()) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
    }
  }

  clear(): void {
    if (this.isLocalStorageAvailable()) {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }

  private isLocalStorageAvailable(): boolean {
    return typeof window !== "undefined" && Boolean(window.localStorage);
  }
}
