import type { NotificationChannel } from "../enums/NotificationChannel";
import type { CampusUser } from "../models/User";
import type { NotificationLog } from "../models/NotificationLog";
import type { IAnnouncement } from "./IAnnouncement";

export interface INotification {
  readonly channel: NotificationChannel;

  send(user: CampusUser, announcement: IAnnouncement): NotificationLog;
}
