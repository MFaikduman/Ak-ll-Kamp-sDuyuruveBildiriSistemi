import { CheckCircle2, GitBranch, Sparkles } from "lucide-react";

export interface ArchitectureStep {
  id: string;
  title: string;
  description: string;
}

interface ArchitectureFlowPanelProps {
  steps: ArchitectureStep[];
}

const emptySteps: ArchitectureStep[] = [
  {
    id: "factory",
    title: "AnnouncementFactory",
    description: "Duyuru nesnesi oluşturulmayı bekliyor."
  },
  {
    id: "publisher",
    title: "AnnouncementPublisher",
    description: "Yayın akışı hazır durumda."
  },
  {
    id: "observer",
    title: "Observer",
    description: "StudentObserver ve TeacherObserver kayıtlı."
  },
  {
    id: "notification-factory",
    title: "NotificationFactory",
    description: "Kullanıcı tercihine göre kanal seçecek."
  },
  {
    id: "notification-center",
    title: "NotificationCenter",
    description: "Singleton log merkezi beklemede."
  }
];

export function ArchitectureFlowPanel({ steps }: ArchitectureFlowPanelProps) {
  const visibleSteps = steps.length > 0 ? steps : emptySteps;

  return (
    <section className="panel flow-panel" aria-labelledby="flow-panel-title">
      <div className="section-heading">
        <GitBranch size={23} aria-hidden="true" />
        <div>
          <p className="eyebrow">Canlı Mimari Akış</p>
          <h2 id="flow-panel-title">Duyuru yayınlama zinciri</h2>
        </div>
        <span className="panel-pill">Observer + Factory + Singleton</span>
      </div>

      <ol className="flow-list">
        {visibleSteps.map((step, index) => {
          const isCompleted = steps.length > 0 && index < steps.length;

          return (
            <li className={isCompleted ? "flow-step flow-step-complete" : "flow-step"} key={step.id}>
              <div className="flow-index" aria-hidden="true">
                {isCompleted ? <CheckCircle2 size={18} /> : <Sparkles size={17} />}
              </div>
              <div>
                <strong>{step.title}</strong>
                <p>{step.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
