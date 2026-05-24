import { BellRing, Layers3, RadioTower, Users } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnnouncementFactory } from "../../application/factories/AnnouncementFactory";
import type { AnnouncementFactoryInput } from "../../application/factories/AnnouncementFactory";
import { AnnouncementPublisher } from "../../application/services/AnnouncementPublisher";
import { NotificationDispatcherService } from "../../application/services/NotificationDispatcherService";
import { NotificationChannel } from "../../domain/enums/NotificationChannel";
import { UserRole } from "../../domain/enums/UserRole";
import type { NotificationLog } from "../../domain/models/NotificationLog";
import type { CampusUser } from "../../domain/models/User";
import { StudentObserver, TeacherObserver } from "../../domain/models/UserObservers";
import { NotificationCenter } from "../../infrastructure/singleton/NotificationCenter";
import { InMemoryUserRepository } from "../../infrastructure/storage/InMemoryUserRepository";
import {
  ArchitectureFlowPanel,
  type ArchitectureStep
} from "../components/ArchitectureFlowPanel";
import { AnnouncementForm } from "../components/AnnouncementForm";
import { NotificationLogPanel } from "../components/NotificationLogPanel";
import { PatternInfo } from "../components/PatternInfo";
import { StatCard } from "../components/StatCard";
import { UserList } from "../components/UserList";

const architectureSteps: ArchitectureStep[] = [
  {
    id: "announcement-factory",
    title: "AnnouncementFactory",
    description: "AnnouncementFactory duyuru nesnesini oluşturdu."
  },
  {
    id: "announcement-publisher",
    title: "AnnouncementPublisher",
    description: "AnnouncementPublisher duyuruyu yayınladı."
  },
  {
    id: "observer",
    title: "Observer yapısı",
    description: "Observer yapısı kullanıcıları bilgilendirdi."
  },
  {
    id: "notification-factory",
    title: "NotificationFactory",
    description: "NotificationFactory bildirim kanalını oluşturdu."
  },
  {
    id: "notification-center",
    title: "NotificationCenter",
    description: "NotificationCenter log kaydını merkezi olarak tuttu."
  }
];

export function DashboardPage() {
  const userRepository = useMemo(() => new InMemoryUserRepository(), []);
  const notificationDispatcher = useMemo(() => new NotificationDispatcherService(), []);
  const notificationCenter = useMemo(() => NotificationCenter.getInstance(), []);
  const publisherRef = useRef(new AnnouncementPublisher());
  const flowTimersRef = useRef<number[]>([]);

  const [users, setUsers] = useState<CampusUser[]>(() => userRepository.getUsers());
  const [logs, setLogs] = useState<NotificationLog[]>(() => notificationCenter.getLogs());
  const [publishedCount, setPublishedCount] = useState(0);
  const [visibleFlowSteps, setVisibleFlowSteps] = useState<ArchitectureStep[]>([]);

  useEffect(() => {
    const publisher = publisherRef.current;
    publisher.clearObservers();

    users.forEach((user) => {
      const observer =
        user.role === UserRole.Student
          ? new StudentObserver(user, notificationDispatcher)
          : new TeacherObserver(user, notificationDispatcher);

      publisher.addObserver(observer);
    });
  }, [notificationDispatcher, users]);

  useEffect(() => {
    return () => {
      flowTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  const animateArchitectureFlow = () => {
    flowTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
    flowTimersRef.current = [];
    setVisibleFlowSteps([]);

    architectureSteps.forEach((step, index) => {
      const timerId = window.setTimeout(() => {
        setVisibleFlowSteps((currentSteps) => [...currentSteps, step]);
      }, index * 260);

      flowTimersRef.current.push(timerId);
    });
  };

  const handleCreateAnnouncement = (input: AnnouncementFactoryInput) => {
    const announcement = AnnouncementFactory.createAnnouncement(input);

    animateArchitectureFlow();
    publisherRef.current.publish(announcement);
    setPublishedCount((current) => current + 1);
    setLogs(notificationCenter.getLogs());
  };

  const handlePreferenceChange = (userId: string, channel: NotificationChannel) => {
    setUsers((currentUsers) =>
      currentUsers.map((user) =>
        user.id === userId ? user.withNotificationPreference(channel) : user
      )
    );
  };

  const handleClearLogs = () => {
    notificationCenter.clear();
    setLogs([]);
  };

  return (
    <main className="app-shell">
      <section className="hero-section" aria-labelledby="project-title">
        <div className="hero-copy">
          <p className="eyebrow">BİL 3204 Yazılım Mimari ve Tasarımı</p>
          <h1 id="project-title">Akıllı Kampüs Duyuru ve Bildirim Yönetim Sistemi</h1>
          <p>
            Observer, Factory ve Singleton tasarım desenlerini katmanlı mimari içinde
            gösteren interaktif kampüs duyuru uygulaması.
          </p>
        </div>
        <div className="hero-stats" aria-label="Uygulama özeti">
          <StatCard icon={Users} label="Kullanıcı" value={String(users.length)} />
          <StatCard
            icon={RadioTower}
            label="Observer"
            value={String(publisherRef.current.getObserverCount() || users.length)}
          />
          <StatCard icon={BellRing} label="Bildirim Logu" value={String(logs.length)} />
          <StatCard icon={Layers3} label="Katman" value="4" />
        </div>
      </section>

      <section className="workspace-grid" aria-label="Duyuru yönetim alanı">
        <UserList users={users} onPreferenceChange={handlePreferenceChange} />
        <AnnouncementForm onCreateAnnouncement={handleCreateAnnouncement} />
        <ArchitectureFlowPanel steps={visibleFlowSteps} />
        <NotificationLogPanel logs={logs} onClear={handleClearLogs} />
      </section>

      <PatternInfo />

      <p className="footer-note">Yayınlanan duyuru sayısı: {publishedCount}</p>
    </main>
  );
}
