import type { IAnnouncement } from "../interfaces/IAnnouncement";
import type { IAnnouncementObserver } from "../interfaces/IAnnouncementObserver";
import type { INotificationDispatcher } from "../interfaces/INotificationDispatcher";
import type { CampusUser } from "./User";

export abstract class BaseUserObserver implements IAnnouncementObserver {
  constructor(
    protected readonly user: CampusUser,
    private readonly notificationDispatcher: INotificationDispatcher
  ) {}

  update(announcement: IAnnouncement): void {
    console.info(
      `[${this.getObserverName()}] ${this.user.fullName} duyuruyu aldı: ${announcement.getSummary()}`
    );
    this.notificationDispatcher.dispatch(this.user, announcement);
  }

  getUser(): CampusUser {
    return this.user;
  }

  abstract getObserverName(): string;
}

export class StudentObserver extends BaseUserObserver {
  constructor(user: CampusUser, notificationDispatcher: INotificationDispatcher) {
    super(user, notificationDispatcher);
  }

  getObserverName(): string {
    return "StudentObserver";
  }
}

export class TeacherObserver extends BaseUserObserver {
  constructor(user: CampusUser, notificationDispatcher: INotificationDispatcher) {
    super(user, notificationDispatcher);
  }

  getObserverName(): string {
    return "TeacherObserver";
  }
}
