import type { NotificationChannel } from "../enums/NotificationChannel";
import type { UserRole } from "../enums/UserRole";

export interface NotificationLog {
  id: string;
  announcementId: string;
  announcementTitle: string;
  channel: NotificationChannel;
  createdAt: string;
  message: string;
  patternStage: string;
  userId: string;
  userName: string;
  userRole: UserRole;
}
