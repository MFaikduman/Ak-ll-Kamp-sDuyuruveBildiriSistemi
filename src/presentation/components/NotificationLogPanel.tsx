import { Bell, Clock3, Layers3, ShieldCheck, Trash2 } from "lucide-react";
import { notificationChannelLabels } from "../../domain/enums/NotificationChannel";
import { userRoleLabels } from "../../domain/enums/UserRole";
import type { NotificationLog } from "../../domain/models/NotificationLog";

interface NotificationLogPanelProps {
  logs: NotificationLog[];
  onClear: () => void;
}

export function NotificationLogPanel({ logs, onClear }: NotificationLogPanelProps) {
  return (
    <section className="panel log-panel" aria-labelledby="log-panel-title">
      <div className="section-heading split-heading">
        <div className="heading-with-icon">
          <ShieldCheck size={23} aria-hidden="true" />
          <div>
            <p className="eyebrow">Bildirim Log Merkezi</p>
            <h2 id="log-panel-title">NotificationCenter</h2>
          </div>
          <span className="singleton-badge">Singleton instance</span>
        </div>
        <button className="ghost-action" type="button" onClick={onClear} disabled={logs.length === 0}>
          <Trash2 size={17} aria-hidden="true" />
          Logları Temizle
        </button>
      </div>

      {logs.length === 0 ? (
        <div className="empty-state">
          <Bell size={26} aria-hidden="true" />
          <p>Henüz bildirim kaydı yok. Bir duyuru yayınlandığında loglar burada görünecek.</p>
        </div>
      ) : (
        <ol className="log-list">
          {logs.map((log) => (
            <li key={log.id} className="log-item">
              <div className="log-item-header">
                <div>
                  <span>{log.userName}</span>
                  <small>{userRoleLabels[log.userRole]}</small>
                </div>
                <time dateTime={log.createdAt}>
                  <Clock3 size={14} aria-hidden="true" />
                  {new Intl.DateTimeFormat("tr-TR", {
                    dateStyle: "short",
                    timeStyle: "short"
                  }).format(new Date(log.createdAt))}
                </time>
              </div>

              <div className="log-meta-grid">
                <span>Bildirim kanalı: {notificationChannelLabels[log.channel]}</span>
                <span>Duyuru: {log.announcementTitle}</span>
                <span className="log-pattern">
                  <Layers3 size={14} aria-hidden="true" />
                  {log.patternStage ?? "NotificationCenter Singleton"}
                </span>
              </div>

              <p>{log.message}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
