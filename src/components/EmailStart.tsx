import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";

/** Takes an email address and carries it to the contact form. */
export default function EmailStart({ id }: { id: string }) {
  const navigate = useNavigate();
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "").trim();
    navigate("/contact", { state: { email } });
  };
  return (
    <form className="email-start" onSubmit={submit}>
      <label className="sr-only" htmlFor={id}>Your email</label>
      <input id={id} name="email" type="email" required placeholder="Enter your email" autoComplete="email" />
      <button type="submit" className="btn">Start a project</button>
    </form>
  );
}
