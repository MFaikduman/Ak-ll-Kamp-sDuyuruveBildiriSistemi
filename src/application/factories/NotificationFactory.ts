import { NotificationChannel } from "../../domain/enums/NotificationChannel";
import type { INotification } from "../../domain/interfaces/INotification";
import {
  EmailNotification,
  PushNotification,
  SmsNotification
} from "../../infrastructure/notification/Notifications";

export class NotificationFactory {
  static createNotification(channel: NotificationChannel): INotification {
    switch (channel) {
      case NotificationChannel.Email:
        return new EmailNotification();
      case NotificationChannel.Sms:
        return new SmsNotification();
      case NotificationChannel.Push:
        return new PushNotification();
      default: {
        const unreachable: never = channel;
        throw new Error(`Desteklenmeyen bildirim kanalı: ${unreachable}`);
      }
    }
  }
}
