import { AnnouncementType } from "../enums/AnnouncementType";
import type { TargetAudience } from "../enums/TargetAudience";
import type { IAnnouncement } from "../interfaces/IAnnouncement";

export interface AnnouncementProps {
  id: string;
  type: AnnouncementType;
  title: string;
  content: string;
  targetAudience: TargetAudience;
  createdAt: string;
}

export abstract class BaseAnnouncement implements IAnnouncement {
  readonly id: string;
  readonly type: AnnouncementType;
  readonly title: string;
  readonly content: string;
  readonly targetAudience: TargetAudience;
  readonly createdAt: string;

  protected constructor(props: AnnouncementProps) {
    this.id = props.id;
    this.type = props.type;
    this.title = props.title;
    this.content = props.content;
    this.targetAudience = props.targetAudience;
    this.createdAt = props.createdAt;
  }

  abstract getDisplayLabel(): string;

  getSummary(): string {
    return `${this.getDisplayLabel()}: ${this.title}`;
  }
}

export class ExamAnnouncement extends BaseAnnouncement {
  constructor(props: AnnouncementProps) {
    super(props);
  }

  getDisplayLabel(): string {
    return "Sınav Duyurusu";
  }
}

export class EventAnnouncement extends BaseAnnouncement {
  constructor(props: AnnouncementProps) {
    super(props);
  }

  getDisplayLabel(): string {
    return "Etkinlik Duyurusu";
  }
}

export class FoodMenuAnnouncement extends BaseAnnouncement {
  constructor(props: AnnouncementProps) {
    super(props);
  }

  getDisplayLabel(): string {
    return "Yemek Menüsü Duyurusu";
  }
}

export class LibraryAnnouncement extends BaseAnnouncement {
  constructor(props: AnnouncementProps) {
    super(props);
  }

  getDisplayLabel(): string {
    return "Kütüphane Duyurusu";
  }
}
