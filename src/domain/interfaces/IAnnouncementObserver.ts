import type { IAnnouncement } from "./IAnnouncement";
import type { CampusUser } from "../models/User";

export interface IAnnouncementObserver {
  update(announcement: IAnnouncement): void;
  getUser(): CampusUser;
  getObserverName(): string;
}
