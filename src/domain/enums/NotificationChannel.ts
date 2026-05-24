export enum NotificationChannel {
  Email = "Email",
  Sms = "SMS",
  Push = "Push"
}

export const notificationChannelLabels: Record<NotificationChannel, string> = {
  [NotificationChannel.Email]: "Email",
  [NotificationChannel.Sms]: "SMS",
  [NotificationChannel.Push]: "Push"
};
