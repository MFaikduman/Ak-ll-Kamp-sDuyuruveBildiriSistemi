import type { IAnnouncement } from "../../domain/interfaces/IAnnouncement";
import type { INotificationDispatcher } from "../../domain/interfaces/INotificationDispatcher";
import type { NotificationLog } from "../../domain/models/NotificationLog";
import type { CampusUser } from "../../domain/models/User";
import { NotificationFactory } from "../factories/NotificationFactory";
import { NotificationCenter } from "../../infrastructure/singleton/NotificationCenter";

export class NotificationDispatcherService implements INotificationDispatcher {
  dispatch(user: CampusUser, announcement: IAnnouncement): NotificationLog {
    const notification = NotificationFactory.createNotification(user.notificationPreference);
    const log = notification.send(user, announcement);

    NotificationCenter.getInstance().addLog(log);

    return log;
  }
}
