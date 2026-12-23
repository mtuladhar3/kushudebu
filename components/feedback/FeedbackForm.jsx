"use client";

import { useState } from "react";

const field = "mt-2 w-full rounded-2xl border border-edge bg-mist px-4 py-3.5 text-sm font-normal outline-none transition-colors focus:border-brand focus:bg-white";
const chip = "block cursor-pointer rounded-full border border-edge px-4 py-2.5 text-sm font-semibold transition-colors hover:border-brand-sky peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-sky";
const MAX = 1000;

function Choices({ legend, name, options, required }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">{legend}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <label key={option}>
            <input type="radio" name={name} value={option} required={required} className="peer sr-only" />
            <span className={chip}>{option}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

// There is no server yet, so this opens the visitor's own email app with the feedback filled in.
export default function FeedbackForm({ email }) {
  const [message, setMessage] = useState("");
  const [opened, setOpened] = useState(false);

  const send = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [data.get("message"), "", `Experience: ${data.get("rating") || "Not given"}`, `Name: ${data.get("name") || "Not given"}`, `Email: ${data.get("from") || "Not given"}`];
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`Feedback: ${data.get("topic")}`)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setOpened(true);
  };

  return (
    <form onSubmit={send} className="space-y-7">
      <Choices legend="What is your feedback about?" name="topic" options={["Website", "Health services", "Projects", "Volunteering", "Other"]} required />
      <Choices legend="How was your experience? (optional)" name="rating" options={["Excellent", "Good", "Fair", "Poor"]} />

      <label className="block text-sm font-semibold">
        Your feedback
        <textarea name="message" required rows={6} maxLength={MAX} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Tell us what went well and what we could do better." className={field} />
        <span className="mt-2 block text-right text-xs font-normal tabular-nums text-muted">{message.length} / {MAX}</span>
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Your name (optional)
          <input name="name" autoComplete="name" className={field} />
        </label>
        <label className="text-sm font-semibold">
          Your email (optional)
          <input name="from" type="email" autoComplete="email" className={field} />
        </label>
      </div>

      <div>
        <button type="submit" disabled={!email} className="rounded-md bg-brand-red px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-sky disabled:cursor-not-allowed disabled:opacity-50">
          Send Feedback
        </button>
        <p role="status" className="mt-3 text-sm text-muted">
          {opened ? "Your email app should now be open. Press send there to finish." : "This opens your email app with your feedback ready to send."}
        </p>
      </div>
    </form>
  );
}
