import { Boxes, Factory, RadioTower, SquareStack } from "lucide-react";

const patterns = [
  {
    title: "Observer Pattern",
    icon: RadioTower,
    text: "AnnouncementPublisher, StudentObserver ve TeacherObserver nesnelerini sisteme kaydeder. Yeni duyuru yayınlandığında ilgili kullanıcılar otomatik olarak bilgilendirilir."
  },
  {
    title: "Factory Pattern",
    icon: Factory,
    text: "AnnouncementFactory seçilen duyuru tipine göre ExamAnnouncement, EventAnnouncement, FoodMenuAnnouncement veya LibraryAnnouncement nesnesi üretir. NotificationFactory ise kullanıcının tercih ettiği bildirim kanalına göre Email, SMS veya Push bildirimi oluşturur."
  },
  {
    title: "Singleton Pattern",
    icon: SquareStack,
    text: "NotificationCenter sistem genelinde tek örnek olarak çalışır. Tüm bildirim kayıtları bu merkezde toplanır ve log yönetimi tek noktadan yapılır."
  },
  {
    title: "Katmanlı Mimari",
    icon: Boxes,
    text: "Domain, Application, Infrastructure ve Presentation katmanları ayrı sorumluluklara sahiptir. Böylece sistem genişletilebilir ve bakımı kolay hale gelir."
  }
];

export function PatternInfo() {
  return (
    <section className="pattern-section" aria-labelledby="pattern-info-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Ödev Gereksinimleri</p>
          <h2 id="pattern-info-title">Tasarım desenleri ve mimari</h2>
        </div>
      </div>
      <div className="pattern-grid">
        {patterns.map((pattern) => {
          const Icon = pattern.icon;

          return (
            <article className="pattern-card" key={pattern.title}>
              <div className="pattern-icon">
                <Icon size={22} aria-hidden="true" />
              </div>
              <h3>{pattern.title}</h3>
              <p>{pattern.text}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
