import { TargetAudience } from "../../domain/enums/TargetAudience";
import { UserRole } from "../../domain/enums/UserRole";
import type { IAnnouncement } from "../../domain/interfaces/IAnnouncement";
import type { IAnnouncementObserver } from "../../domain/interfaces/IAnnouncementObserver";

export class AnnouncementPublisher {
  private observers: IAnnouncementObserver[] = [];

  addObserver(observer: IAnnouncementObserver): void {
    const alreadyRegistered = this.observers.some(
      (registeredObserver) => registeredObserver.getUser().id === observer.getUser().id
    );

    if (!alreadyRegistered) {
      this.observers.push(observer);
    }
  }

  removeObserver(userId: string): void {
    this.observers = this.observers.filter((observer) => observer.getUser().id !== userId);
  }

  clearObservers(): void {
    this.observers = [];
  }

  getObserverCount(): number {
    return this.observers.length;
  }

  publish(announcement: IAnnouncement): void {
    console.info(`[AnnouncementPublisher] Yayınlandı: ${announcement.getSummary()}`);

    this.observers
      .filter((observer) => this.canReceiveAnnouncement(observer, announcement))
      .forEach((observer) => observer.update(announcement));
  }

  private canReceiveAnnouncement(
    observer: IAnnouncementObserver,
    announcement: IAnnouncement
  ): boolean {
    if (announcement.targetAudience === TargetAudience.All) {
      return true;
    }

    if (announcement.targetAudience === TargetAudience.Student) {
      return observer.getUser().role === UserRole.Student;
    }

    return observer.getUser().role === UserRole.Teacher;
  }
}
