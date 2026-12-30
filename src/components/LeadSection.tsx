import { LeadForm } from "./LeadForm";
import { Icon } from "./Icon";
import { isPreview, siteConfig, withBasePath } from "@/lib/site";

type LeadSectionProps = {
  source: string;
  title?: string;
  description?: string;
  showPresentation?: boolean;
  id?: string;
};

export function LeadSection({
  source,
  title = "Готовы рассчитать стоимость вашего проекта?",
  description = "Отправьте техническое задание или свяжитесь с нашим менеджером для консультации. Подготовим расчёт под ваш объект.",
  showPresentation = false,
  id = "lead",
}: LeadSectionProps) {
  const headingId = `${source.replace(/[^a-z0-9]+/gi, "-")}-heading`;

  return (
    <section
      className="section lead-section"
      id={id}
      aria-labelledby={headingId}
    >
      <div className="shell lead-section__grid">
        <div className="lead-section__copy">
          <p className="eyebrow eyebrow--light">Заявка</p>
          <h2 id={headingId}>{title}</h2>
          <p className="lead-section__description">{description}</p>

          <div className="lead-section__contacts">
            <a
              href={siteConfig.phoneHref}
              className="contact-line"
              data-goal="phone_click"
            >
              <span className="contact-line__icon">
                <Icon name="phone" />
              </span>
              <span>
                <span className="contact-line__label">Телефон</span>
                <span className="contact-line__value">{siteConfig.phone}</span>
              </span>
            </a>
            <a
              href={siteConfig.emailHref}
              className="contact-line"
              data-goal="email_click"
            >
              <span className="contact-line__icon">
                <Icon name="mail" />
              </span>
              <span>
                <span className="contact-line__label">Email</span>
                <span className="contact-line__value">{siteConfig.email}</span>
              </span>
            </a>
            <div className="contact-line">
              <span className="contact-line__icon">
                <Icon name="clock" />
              </span>
              <span>
                <span className="contact-line__label">Режим работы</span>
                <span className="contact-line__value">{siteConfig.hours}</span>
              </span>
            </div>
          </div>

          {showPresentation && (
            <a
              className="btn btn--outline btn--presentation"
              href={withBasePath(siteConfig.presentationPath)}
              download
              data-goal="presentation_download"
            >
              <Icon name="download" />
              Скачать презентацию
            </a>
          )}
        </div>

        <div className="lead-section__form">
          <LeadForm source={source} tone="light" preview={isPreview} />
        </div>
      </div>
    </section>
  );
}
