import { useRef, useState, type FormEvent } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useLocation } from "react-router-dom";
import { FiArrowRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import corridor from "../assets/photos/corridor.webp";
import { company, services } from "../content";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export default function Contact() {
  // Set by the email field and the calendar on the home page
  const start = (useLocation().state ?? {}) as { email?: string; day?: string };
  const [service, setService] = useState(services[0]);
  const [errors, setErrors] = useState<Errors>({});
  const [brief, setBrief] = useState<string | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const found: Errors = {};
    if (!get("name")) found.name = "Enter your name so we know who to reply to.";
    if (!/^\S+@\S+\.\S+$/.test(get("email")))
      found.email = "Enter an email address like name@example.com.";
    if (get("message").length < 10) found.message = "Describe the problem in a sentence or two.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setBrief(null);
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const organisation = get("organisation");
    const text = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      ...(organisation ? [`Organisation: ${organisation}`] : []),
      `Service: ${service.name}`,
      ...(start.day ? [`Call me on: ${start.day}`] : []),
      "",
      get("message"),
    ].join("\n");
    setBrief(text);
    const subject = `Project: ${service.name}, from ${get("name")}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(brief ?? "");
      toast.success("Message copied");
    } catch {
      toast.error("Your browser blocked copying. Select the text instead.");
    }
  };

  const describe = (key: keyof Errors) =>
    errors[key]
      ? { "aria-invalid": true, "aria-describedby": `${key}-error` }
      : {};
  const problem = (key: keyof Errors) =>
    errors[key] && (
      <p className="field-error" id={`${key}-error`}>
        {errors[key]}
      </p>
    );

  return (
    <section className="contact wrap">
      <aside className="dark">
        <img src={corridor} alt="" />
        <h1>Start a project</h1>
        <ul>
          <li><FiPhone aria-hidden="true" /><a href={company.phoneHref}>{company.phone}</a></li>
          <li><FiMail aria-hidden="true" /><a href={`mailto:${company.email}`}>{company.email}</a></li>
          <li><FiMapPin aria-hidden="true" /><address>{company.address.join(", ")}</address></li>
        </ul>
      </aside>
      <div className="contact-main">
        <h2>What do you need built?</h2>
        <p>Fill this in and your email app opens with the message ready to send.</p>
        {start.day && <p className="contact-day">We'll call you on <b>{start.day}</b>. Add your phone number to the message.</p>}
        <form ref={form} onSubmit={submit} noValidate>
          <fieldset>
            <legend>Kind of work</legend>
            <div className="choices">
              {services.map((s) => (
                <label key={s.id}>
                  <input
                    type="radio"
                    name="service"
                    value={s.id}
                    checked={s.id === service.id}
                    onChange={() => setService(s)}
                  />
                  <span>{s.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="field-pair">
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" autoComplete="name" {...describe("name")} />
              {problem("name")}
            </div>
            <div className="field">
              <label htmlFor="organisation">Organisation (optional)</label>
              <input id="organisation" name="organisation" autoComplete="organization" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" defaultValue={start.email} autoComplete="email" {...describe("email")} />
            {problem("email")}
          </div>
          <div className="field">
            <label htmlFor="message">Describe it in your own words</label>
            <textarea id="message" name="message" rows={5} {...describe("message")} />
            {problem("message")}
          </div>
          <button type="submit" className="btn">Open in email <FiArrowRight aria-hidden="true" /></button>
        </form>
        <div role="status">
          {brief && (
            <div className="brief">
              <p>
                Your email app should now be open. Press send there to reach us. If nothing opened,
                copy the message and send it to {company.email}.
              </p>
              <pre>{brief}</pre>
              <button type="button" className="text-link" onClick={copy}>Copy message</button>
            </div>
          )}
        </div>
      </div>
      <Toaster position="bottom-center" />
    </section>
  );
}
