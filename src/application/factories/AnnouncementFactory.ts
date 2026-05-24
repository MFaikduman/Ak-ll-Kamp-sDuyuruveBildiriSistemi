import { AnnouncementType } from "../../domain/enums/AnnouncementType";
import type { TargetAudience } from "../../domain/enums/TargetAudience";
import {
  EventAnnouncement,
  ExamAnnouncement,
  FoodMenuAnnouncement,
  LibraryAnnouncement,
  type AnnouncementProps
} from "../../domain/models/Announcement";
import type { IAnnouncement } from "../../domain/interfaces/IAnnouncement";

export interface AnnouncementFactoryInput {
  type: AnnouncementType;
  title: string;
  content: string;
  targetAudience: TargetAudience;
}

export class AnnouncementFactory {
  static createAnnouncement(input: AnnouncementFactoryInput): IAnnouncement {
    const props: AnnouncementProps = {
      ...input,
      id: AnnouncementFactory.createId(input.type),
      createdAt: new Date().toISOString()
    };

    switch (input.type) {
      case AnnouncementType.Exam:
        return new ExamAnnouncement(props);
      case AnnouncementType.Event:
        return new EventAnnouncement(props);
      case AnnouncementType.FoodMenu:
        return new FoodMenuAnnouncement(props);
      case AnnouncementType.Library:
        return new LibraryAnnouncement(props);
      default: {
        const unreachable: never = input.type;
        throw new Error(`Desteklenmeyen duyuru tipi: ${unreachable}`);
      }
    }
  }

  private static createId(type: AnnouncementType): string {
    return `${type.toLowerCase()}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }
}
