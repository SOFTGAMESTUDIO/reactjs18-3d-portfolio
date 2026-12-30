import { motion } from "framer-motion";

import { EarthCanvas } from "../canvas";
import { SectionWrapper } from "../../hoc";
import { slideIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { useManagedForm } from "../../lib/formHandler";

const Contact = () => {
  // Single form handler: edit `src/lib/formHandler.ts` or `.env` to change behavior globally.
  const form = useManagedForm("contact");
  const { links } = config;
  const hasDirectLinks = Boolean(
    links.email || links.phone || links.linkedin || links.location
  );

  return (
    <div className="flex flex-col-reverse gap-6 overflow-hidden xl:mt-4 xl:flex-row xl:gap-10">
      <motion.div
        variants={slideIn("left", "tween", 0.08, 0.3)}
        className="quiet-panel flex-[0.88] rounded-xl p-4 sm:p-8"
      >
        <Header useMotion={false} {...config.contact} />

        <p className="mt-2 text-[14.5px] leading-relaxed text-cream-muted">
          {config.contact.intro}
        </p>

        {hasDirectLinks && (
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-y border-outline-warm/40 py-3">
            {links.email && (
              <a
                href={`mailto:${links.email}`}
                className="text-[13px] font-medium text-cream transition-colors hover:text-gold"
              >
                {links.email}
              </a>
            )}
            {links.phone && (
              <a
                href={`tel:${links.phone.replace(/\s+/g, "")}`}
                className="font-mono tabular-nums text-[13px] font-medium text-cream transition-colors hover:text-gold"
              >
                {links.phone}
              </a>
            )}
            {links.linkedin && (
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] font-medium text-cream transition-colors hover:text-gold"
              >
                LinkedIn
              </a>
            )}
            {links.location && (
              <span className="text-[13px] text-secondary">
                {links.location}
              </span>
            )}
          </div>
        )}

        <form
          onSubmit={form.handleSubmit}
          noValidate
          className="mt-5 flex flex-col gap-3.5"
        >
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={form.values.website}
              onChange={form.handleChange}
            />
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div className="flex flex-col">
              <label
                htmlFor="contact-name"
                className="mb-1 text-[13px] font-medium text-cream"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={form.values.name}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                aria-invalid={Boolean(form.errors.name)}
                aria-describedby={
                  form.errors.name ? "contact-name-error" : undefined
                }
                placeholder="Your full name"
                className={`min-h-[44px] rounded-xl border bg-surface-lowest px-4 py-2.5 text-[16px] text-cream placeholder:text-secondary/70 outline-none transition-colors duration-150 focus:border-gold sm:text-[14px] ${
                  form.errors.name
                    ? "border-terracotta"
                    : "border-outline-warm/70"
                }`}
              />
              {form.errors.name && (
                <p
                  id="contact-name-error"
                  role="alert"
                  className="mt-1 text-[12px] text-terracotta"
                >
                  {form.errors.name}
                </p>
              )}
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="contact-email"
                className="mb-1 text-[13px] font-medium text-cream"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={form.values.email}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                aria-invalid={Boolean(form.errors.email)}
                aria-describedby={
                  form.errors.email ? "contact-email-error" : undefined
                }
                placeholder="you@company.com"
                className={`min-h-[44px] rounded-xl border bg-surface-lowest px-4 py-2.5 text-[16px] text-cream placeholder:text-secondary/70 outline-none transition-colors duration-150 focus:border-gold sm:text-[14px] ${
                  form.errors.email
                    ? "border-terracotta"
                    : "border-outline-warm/70"
                }`}
              />
              {form.errors.email && (
                <p
                  id="contact-email-error"
                  role="alert"
                  className="mt-1 text-[12px] text-terracotta"
                >
                  {form.errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="contact-topic"
              className="mb-1 text-[13px] font-medium text-cream"
            >
              Topic
            </label>
            <select
              id="contact-topic"
              name="topic"
              value={form.values.topic}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
              className="min-h-[44px] rounded-xl border border-outline-warm/70 bg-surface-lowest px-4 py-2.5 text-[16px] text-cream outline-none transition-colors duration-150 focus:border-gold sm:text-[14px]"
            >
              {config.contact.openTo.map((item) => (
                <option key={item} value={item} className="bg-surface-low">
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col">
            <div className="mb-1 flex items-center justify-between">
              <label
                htmlFor="contact-message"
                className="text-[13px] font-medium text-cream"
              >
                Message
              </label>
              <span className="font-mono tabular-nums text-[11px] text-secondary">
                {form.values.message.length}/{form.maxMessageLength}
              </span>
            </div>
            <textarea
              id="contact-message"
              rows={3}
              name="message"
              value={form.values.message}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
              aria-invalid={Boolean(form.errors.message)}
              aria-describedby={
                form.errors.message ? "contact-message-error" : undefined
              }
              placeholder="Write a brief message"
              className={`rounded-xl border bg-surface-lowest px-4 py-2.5 text-[16px] text-cream placeholder:text-secondary/70 outline-none transition-colors duration-150 focus:border-gold sm:text-[14px] ${
                form.errors.message
                  ? "border-terracotta"
                  : "border-outline-warm/70"
              }`}
            />
            {form.errors.message && (
              <p
                id="contact-message-error"
                role="alert"
                className="mt-1 text-[12px] text-terracotta"
              >
                {form.errors.message}
              </p>
            )}
          </div>

          <div className="flex items-center pt-1">
            <button
              type="submit"
              disabled={form.isSubmitting}
              className="min-h-[44px] w-full rounded-lg bg-gold px-6 py-2.5 text-[14px] font-semibold text-on-gold transition-colors duration-150 hover:bg-gold-dim disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {form.isSubmitting ? "Sending..." : "Send message"}
            </button>
          </div>

          {form.feedback && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-lg border px-4 py-3 text-[13px] ${
                form.status === "success"
                  ? "border-teal/40 bg-teal-container/70 text-teal"
                  : "border-terracotta/40 bg-terracotta/10 text-terracotta"
              }`}
            >
              {form.feedback}
            </div>
          )}
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.08, 0.3)}
        className="relative h-[240px] sm:h-[360px] md:h-[440px] xl:h-auto xl:flex-1"
      >
        <EarthCanvas />
        <p className="pointer-events-none absolute inset-x-0 bottom-1.5 text-center font-mono text-[11px] text-secondary">
          Drag to rotate globe
        </p>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
