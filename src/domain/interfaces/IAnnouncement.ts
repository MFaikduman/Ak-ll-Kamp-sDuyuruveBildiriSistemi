import type { AnnouncementType } from "../enums/AnnouncementType";
import type { TargetAudience } from "../enums/TargetAudience";

export interface IAnnouncement {
  readonly id: string;
  readonly type: AnnouncementType;
  readonly title: string;
  readonly content: string;
  readonly targetAudience: TargetAudience;
  readonly createdAt: string;

  getDisplayLabel(): string;
  getSummary(): string;
}
