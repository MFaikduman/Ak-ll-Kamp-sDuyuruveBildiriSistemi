import { NotificationChannel } from "../../domain/enums/NotificationChannel";
import { UserRole } from "../../domain/enums/UserRole";
import { CampusUser } from "../../domain/models/User";

export class InMemoryUserRepository {
  getUsers(): CampusUser[] {
    return [
      new CampusUser("user-1", "Ahmet Yılmaz", UserRole.Student, NotificationChannel.Email),
      new CampusUser("user-2", "Zeynep Kaya", UserRole.Student, NotificationChannel.Push),
      new CampusUser("user-3", "Mehmet Demir", UserRole.Teacher, NotificationChannel.Sms)
    ];
  }
}
