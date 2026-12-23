"use client";

const field = "mt-2 w-full rounded-2xl border border-edge bg-mist px-4 py-3.5 text-sm outline-none transition-colors focus:border-brand focus:bg-white";

// Opens the visitor's own email app with the message filled in.
export default function ContactForm({ email }) {
  const send = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("from")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(data.get("subject"))}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={send} className="grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-semibold">
        Your name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="text-sm font-semibold">
        Your email
        <input name="from" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="text-sm font-semibold sm:col-span-2">
        Subject
        <select name="subject" className={field}>
          {["General question", "Donation", "Medical supplies", "Sponsorship", "Volunteering", "Feedback"].map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
      <label className="text-sm font-semibold sm:col-span-2">
        Message
        <textarea name="message" required rows={6} className={field} />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" disabled={!email} className="rounded-md bg-brand-red px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-sky disabled:cursor-not-allowed disabled:opacity-50">
          Send Message
        </button>
        {!email && <p className="mt-3 text-sm text-muted">Online messages are not set up yet.</p>}
      </div>
    </form>
  );
}
