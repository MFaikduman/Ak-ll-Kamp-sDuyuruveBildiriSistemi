import type { INotificationLogRepository } from "../../domain/interfaces/INotificationLogRepository";
import type { NotificationLog } from "../../domain/models/NotificationLog";
import { LocalStorageNotificationLogRepository } from "../storage/LocalStorageNotificationLogRepository";

export class NotificationCenter {
  private static instance: NotificationCenter | null = null;
  private readonly repository: INotificationLogRepository;
  private logs: NotificationLog[];

  private constructor(repository: INotificationLogRepository) {
    this.repository = repository;
    this.logs = repository.getAll();
  }

  static getInstance(): NotificationCenter {
    if (!NotificationCenter.instance) {
      NotificationCenter.instance = new NotificationCenter(new LocalStorageNotificationLogRepository());
    }

    return NotificationCenter.instance;
  }

  addLog(log: NotificationLog): void {
    this.logs = [log, ...this.logs];
    this.repository.save(this.logs);

    console.info(`[NotificationCenter] ${log.message}`);
  }

  getLogs(): NotificationLog[] {
    return [...this.logs];
  }

  clear(): void {
    this.logs = [];
    this.repository.clear();
    console.info("[NotificationCenter] Bildirim kayıtları temizlendi.");
  }
}
