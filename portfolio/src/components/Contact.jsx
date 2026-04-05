import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../data/profile";
import { unsplash } from "../data/unsplash";
import { slideUp, viewportOnce } from "../utils/animationVariants";

const formEndpoint = import.meta.env.VITE_CONTACT_FORM_URL;

export default function Contact() {
  const [status, setStatus] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);

    if (!formEndpoint) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${profile.name}`);
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("opened");
      return;
    }

    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      setStatus(res.ok ? "ok" : "error");
      if (res.ok) form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 md:py-32"
      style={{
        backgroundImage: `linear-gradient(165deg, rgba(31,61,43,0.92) 0%, rgba(107,79,58,0.75) 100%), url(${unsplash.contact}&w=1920)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" />

      <div className="relative z-[1] mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-2 md:items-start md:gap-16 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={slideUp}
          className="text-cream"
        >
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.25em] text-sky/90">
            Contact
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
            Let&apos;s build calm, measurable momentum.
          </h2>
          <p className="mt-5 font-sans text-base leading-relaxed text-cream/85">
            Share a short brief — channels, goals, and timelines. I&apos;ll respond from{" "}
            <a className="font-semibold underline-offset-2 hover:underline" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            .
          </p>
          <ul className="mt-10 space-y-3 font-sans text-sm text-cream/90">
            <li>
              <span className="text-sky/90">Phone</span> · {profile.phone}
            </li>
            <li>
              <span className="text-sky/90">Location</span> · {profile.location}
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline-offset-2 hover:underline"
              >
                LinkedIn profile
              </a>
            </li>
          </ul>
          <div className="mt-12 border-t border-cream/10 pt-10">
            <a
              href="/Hridya_Sajeev_Resume.pdf"
              download
              className="inline-flex items-center gap-3 rounded-full border border-cream/30 bg-cream/5 px-6 py-3 font-sans text-xs font-semibold uppercase tracking-wider text-cream transition hover:bg-cream hover:text-forest"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              Download Full CV
            </a>
          </div>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.65, delay: 0.05 }}
          className="organic-blob rounded-[2rem] border border-cream/20 bg-cream/95 p-8 shadow-card md:p-10"
        >
          <div className="space-y-5">
            <div>
              <label htmlFor="name" className="font-sans text-sm font-medium text-forest">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="mt-2 w-full rounded-xl border border-forest/15 bg-cream px-4 py-3 font-sans text-forest outline-none ring-sky/40 focus:ring-2"
                autoComplete="name"
              />
            </div>
            <div>
              <label htmlFor="email" className="font-sans text-sm font-medium text-forest">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="mt-2 w-full rounded-xl border border-forest/15 bg-cream px-4 py-3 font-sans text-forest outline-none ring-sky/40 focus:ring-2"
                autoComplete="email"
              />
            </div>
            <div>
              <label htmlFor="message" className="font-sans text-sm font-medium text-forest">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="mt-2 w-full resize-y rounded-xl border border-forest/15 bg-cream px-4 py-3 font-sans text-forest outline-none ring-sky/40 focus:ring-2"
              />
            </div>
          </div>
          <button
            type="submit"
            className="mt-8 w-full rounded-xl bg-forest py-3.5 font-sans text-sm font-semibold text-cream transition hover:bg-forest-muted"
          >
            {formEndpoint ? "Send message" : "Send via email"}
          </button>
          {status === "ok" && (
            <p className="mt-4 text-center font-sans text-sm text-forest" role="status">
              Thanks — your message is on its way.
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 text-center font-sans text-sm text-red-700" role="status">
              Something went wrong. Try email instead.
            </p>
          )}
          {status === "opened" && (
            <p className="mt-4 text-center font-sans text-sm text-forest" role="status">
              Your mail app should open with the message pre-filled.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
