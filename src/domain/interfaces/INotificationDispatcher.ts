import type { IAnnouncement } from "./IAnnouncement";
import type { CampusUser } from "../models/User";
import type { NotificationLog } from "../models/NotificationLog";

export interface INotificationDispatcher {
  dispatch(user: CampusUser, announcement: IAnnouncement): NotificationLog;
}
