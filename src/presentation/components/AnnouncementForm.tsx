import { PlayCircle, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import type { AnnouncementFactoryInput } from "../../application/factories/AnnouncementFactory";
import {
  AnnouncementType,
  announcementTypeLabels
} from "../../domain/enums/AnnouncementType";
import { TargetAudience, targetAudienceLabels } from "../../domain/enums/TargetAudience";

interface AnnouncementFormProps {
  onCreateAnnouncement: (input: AnnouncementFactoryInput) => void;
}

const defaultForm: AnnouncementFactoryInput = {
  type: AnnouncementType.Exam,
  title: "Sınav tarihi değişikliği",
  content:
    "BİL 3204 final sınavı tarihi güncellenmiştir. Öğrenciler ve öğretim elemanları yeni takvimi kontrol etmelidir.",
  targetAudience: TargetAudience.All
};

export function AnnouncementForm({ onCreateAnnouncement }: AnnouncementFormProps) {
  const [form, setForm] = useState<AnnouncementFactoryInput>(defaultForm);

  const publishAnnouncement = (input: AnnouncementFactoryInput) => {
    onCreateAnnouncement({
      ...input,
      title: input.title.trim(),
      content: input.content.trim()
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    publishAnnouncement(form);
  };

  const handleRunDemo = () => {
    setForm(defaultForm);
    publishAnnouncement(defaultForm);
  };

  return (
    <section className="panel announcement-panel" aria-labelledby="announcement-form-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Yönetici Paneli</p>
          <h2 id="announcement-form-title">Duyuru oluştur</h2>
        </div>
        <span className="panel-pill">Factory tetikleyici</span>
      </div>

      <form className="announcement-form" onSubmit={handleSubmit}>
        <label>
          Duyuru tipi
          <select
            value={form.type}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                type: event.target.value as AnnouncementType
              }))
            }
          >
            {Object.values(AnnouncementType).map((type) => (
              <option key={type} value={type}>
                {announcementTypeLabels[type]}
              </option>
            ))}
          </select>
        </label>

        <label>
          Hedef kullanıcı tipi
          <select
            value={form.targetAudience}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                targetAudience: event.target.value as TargetAudience
              }))
            }
          >
            {Object.values(TargetAudience).map((audience) => (
              <option key={audience} value={audience}>
                {targetAudienceLabels[audience]}
              </option>
            ))}
          </select>
        </label>

        <label className="form-wide">
          Başlık
          <input
            type="text"
            value={form.title}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                title: event.target.value
              }))
            }
            required
          />
        </label>

        <label className="form-wide">
          İçerik
          <textarea
            value={form.content}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                content: event.target.value
              }))
            }
            required
            rows={5}
          />
        </label>

        <div className="form-actions">
          <button className="primary-action" type="submit">
            <Send size={19} aria-hidden="true" />
            Duyuruyu Yayınla
          </button>
          <button className="secondary-action" type="button" onClick={handleRunDemo}>
            <PlayCircle size={19} aria-hidden="true" />
            Demo Senaryoyu Çalıştır
          </button>
        </div>
      </form>
    </section>
  );
}
