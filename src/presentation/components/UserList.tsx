import { Mail, MessageSquare, Smartphone, Users } from "lucide-react";
import {
  NotificationChannel,
  notificationChannelLabels
} from "../../domain/enums/NotificationChannel";
import { userRoleLabels } from "../../domain/enums/UserRole";
import type { CampusUser } from "../../domain/models/User";

interface UserListProps {
  users: CampusUser[];
  onPreferenceChange: (userId: string, channel: NotificationChannel) => void;
}

const channelIcons = {
  [NotificationChannel.Email]: Mail,
  [NotificationChannel.Sms]: MessageSquare,
  [NotificationChannel.Push]: Smartphone
};

export function UserList({ users, onPreferenceChange }: UserListProps) {
  return (
    <section className="panel user-panel" aria-labelledby="user-list-title">
      <div className="section-heading">
        <Users size={23} aria-hidden="true" />
        <div>
          <p className="eyebrow">Observer Kayıtları</p>
          <h2 id="user-list-title">Kullanıcı listesi</h2>
        </div>
        <span className="panel-pill">{users.length} observer</span>
      </div>

      <div className="user-list">
        {users.map((user) => {
          const ChannelIcon = channelIcons[user.notificationPreference];

          return (
            <article className="user-card" key={user.id}>
              <div className="avatar" aria-hidden="true">
                {user.fullName
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <div className="user-card-main">
                <h3>{user.fullName}</h3>
                <p>
                  {userRoleLabels[user.role]} observer / {notificationChannelLabels[user.notificationPreference]}
                </p>
              </div>
              <label className="compact-select">
                <span>
                  <ChannelIcon size={16} aria-hidden="true" />
                  Bildirim tercihi
                </span>
                <select
                  value={user.notificationPreference}
                  onChange={(event) =>
                    onPreferenceChange(user.id, event.target.value as NotificationChannel)
                  }
                >
                  {Object.values(NotificationChannel).map((channel) => (
                    <option key={channel} value={channel}>
                      {notificationChannelLabels[channel]}
                    </option>
                  ))}
                </select>
              </label>
            </article>
          );
        })}
      </div>
    </section>
  );
}
