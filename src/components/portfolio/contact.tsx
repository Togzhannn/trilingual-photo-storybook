import { useState, type FormEvent } from "react";
import { Music, ShieldCheck, ArrowRight, Sprout, Globe } from "lucide-react";
import { labels, ui } from "@/data/i18n";
import { contact, contactCopy, plans, validateContact } from "@/data/contact";
import { PageHeader, Reveal, ExternalButton } from "./common";
import { GithubIcon, LinkedinIcon, usePortfolio } from "./layout";
export function ContactPage() {
  const { lang } = usePortfolio();
  const [feedback, setFeedback] = useState<"required" | "invalidEmail" | "confirmation" | null>(
    null,
  );
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? ""),
      email = String(data.get("email") ?? ""),
      message = String(data.get("message") ?? "");
    const error = validateContact(name, email, message);
    if (error) {
      setFeedback(error);
      return;
    }
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(name)}&body=${encodeURIComponent(`${name}\n${email}\n\n${message}`)}`;
    setFeedback("confirmation");
  };
  const icons = [ShieldCheck, Sprout, Globe];
  return (
    <>
      <PageHeader page="contact" />
      <div className="plans-grid">
        {plans.map((plan, i) => {
          const Icon = icons[i] ?? Globe;
          return (
            <Reveal key={plan.label.en} delay={i * 80}>
              <article className="neo-card plan-card">
                <div className="plan-label">
                  <span>{plan.label[lang]}</span>
                  <Icon size={22} />
                </div>
                <h2>{typeof plan.title === "string" ? plan.title : plan.title[lang]}</h2>
                <p>{plan.text[lang]}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
      <Reveal>
        <article className="outside-card neo-card">
          <Music size={33} />
          <div>
            <h2>{contactCopy.outside[lang]}</h2>
            <p>{contactCopy.outsideText[lang]}</p>
          </div>
        </article>
      </Reveal>
      <Reveal>
        <section className="contact-card neo-card">
          <p className="eyebrow">{labels.sayHello[lang]}</p>
          <h2>{contactCopy.connect[lang]}</h2>
          <p>{contactCopy.fallback[lang]}</p>
          <div className="contact-links">
            <ExternalButton href={contact.github}>
              <GithubIcon />
              GitHub
            </ExternalButton>
            {contact.linkedin && (
              <ExternalButton href={contact.linkedin} ariaLabel={ui.linkedinAriaLabel[lang]}>
                <LinkedinIcon />
                {ui.linkedin[lang]}
              </ExternalButton>
            )}
          </div>
          {contact.email && (
            <form noValidate onSubmit={submit}>
              <label>
                {contactCopy.name[lang]}
                <input name="name" autoComplete="name" required />
              </label>
              <label>
                {contactCopy.email[lang]}
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label>
                {contactCopy.message[lang]}
                <textarea name="message" rows={5} required />
              </label>
              <button type="submit" className="button primary-button">
                {contactCopy.send[lang]}
                <ArrowRight size={17} />
              </button>
              <p role="status">{feedback && contactCopy[feedback][lang]}</p>
            </form>
          )}
        </section>
      </Reveal>
      <section id="privacy" className="privacy-section">
        <ShieldCheck size={21} />
        <div>
          <h2>{contactCopy.privacyTitle[lang]}</h2>
          <p>{contactCopy.privacy[lang]}</p>
        </div>
      </section>
    </>
  );
}
