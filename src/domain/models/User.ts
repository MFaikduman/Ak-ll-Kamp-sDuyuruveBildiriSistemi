import { NotificationChannel } from "../enums/NotificationChannel";
import { UserRole } from "../enums/UserRole";

export class CampusUser {
  constructor(
    public readonly id: string,
    public readonly fullName: string,
    public readonly role: UserRole,
    public readonly notificationPreference: NotificationChannel
  ) {}

  withNotificationPreference(notificationPreference: NotificationChannel): CampusUser {
    return new CampusUser(this.id, this.fullName, this.role, notificationPreference);
  }
}
