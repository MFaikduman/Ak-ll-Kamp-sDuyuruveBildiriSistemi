import { NotificationChannel } from "../../domain/enums/NotificationChannel";
import type { IAnnouncement } from "../../domain/interfaces/IAnnouncement";
import type { INotification } from "../../domain/interfaces/INotification";
import type { NotificationLog } from "../../domain/models/NotificationLog";
import type { CampusUser } from "../../domain/models/User";

abstract class BaseNotification implements INotification {
  abstract readonly channel: NotificationChannel;

  abstract send(user: CampusUser, announcement: IAnnouncement): NotificationLog;

  protected buildLog(
    user: CampusUser,
    announcement: IAnnouncement,
    deliveryMessage: string
  ): NotificationLog {
    return {
      id: `${this.channel.toLowerCase()}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      announcementId: announcement.id,
      announcementTitle: announcement.title,
      channel: this.channel,
      createdAt: new Date().toISOString(),
      message: deliveryMessage,
      patternStage: "Observer -> NotificationFactory -> NotificationCenter",
      userId: user.id,
      userName: user.fullName,
      userRole: user.role
    };
  }
}

export class EmailNotification extends BaseNotification {
  readonly channel = NotificationChannel.Email;

  send(user: CampusUser, announcement: IAnnouncement): NotificationLog {
    return this.buildLog(
      user,
      announcement,
      `Email gönderildi: ${user.fullName} kullanıcısına "${announcement.title}" duyurusu ulaştı.`
    );
  }
}

export class SmsNotification extends BaseNotification {
  readonly channel = NotificationChannel.Sms;

  send(user: CampusUser, announcement: IAnnouncement): NotificationLog {
    return this.buildLog(
      user,
      announcement,
      `SMS gönderildi: ${user.fullName} kullanıcısına "${announcement.title}" duyurusu ulaştı.`
    );
  }
}

export class PushNotification extends BaseNotification {
  readonly channel = NotificationChannel.Push;

  send(user: CampusUser, announcement: IAnnouncement): NotificationLog {
    return this.buildLog(
      user,
      announcement,
      `Push bildirimi gönderildi: ${user.fullName} kullanıcısına "${announcement.title}" duyurusu ulaştı.`
    );
  }
}
