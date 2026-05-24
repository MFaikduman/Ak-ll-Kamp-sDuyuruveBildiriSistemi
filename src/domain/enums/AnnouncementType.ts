export enum AnnouncementType {
  Exam = "Exam",
  Event = "Event",
  FoodMenu = "FoodMenu",
  Library = "Library"
}

export const announcementTypeLabels: Record<AnnouncementType, string> = {
  [AnnouncementType.Exam]: "Sınav",
  [AnnouncementType.Event]: "Etkinlik",
  [AnnouncementType.FoodMenu]: "Yemekhane",
  [AnnouncementType.Library]: "Kütüphane"
};
