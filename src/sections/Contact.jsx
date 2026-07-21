import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, Navigation, CheckCircle2 } from "lucide-react";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import { slideInLeft, slideInRight } from "../animations/variants";
import { SITE } from "../constants/siteConfig";
import { cn } from "../utils/cn";

const FIELDS = [
  { name: "name", label: "Full Name", type: "text" },
  { name: "phone", label: "Phone Number", type: "tel" },
  { name: "email", label: "Email Address", type: "email" },
  { name: "subject", label: "Subject", type: "text" },
];

function validate(values) {
  const errors = {};
  if (!values.name?.trim()) errors.name = "Please enter your name.";
  if (!values.phone?.trim()) {
    errors.phone = "Please enter a phone number.";
  } else if (!/^[0-9+\-\s]{7,15}$/.test(values.phone)) {
    errors.phone = "Enter a valid phone number.";
  }
  if (!values.email?.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.message?.trim()) errors.message = "Tell us a little about your project.";
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      // Static front-end only: wire this up to your backend, form service
      // (e.g. Formspree) or emailing API of choice.
      setSubmitted(true);
      setValues({});
    }
  }

  return (
    <section id="contact" className="bg-surface py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="DWG.08 / Contact"
          title="Let's plan your next project"
          description="Share a few details and our team will get back to you within one business day."
          align="center"
          className="max-w-2xl mx-auto text-center"
        />

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-5">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-2 lg:sticky lg:top-28 lg:self-start"
          >
            <div className="rounded-3xl bg-primary p-8 text-white">
              <h3 className="font-display text-xl font-semibold">Reach us directly</h3>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
                  <a href={SITE.phoneHref} className="hover:text-secondary">{SITE.phone}</a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
                  <a href="mailto:info@shreeshyamconstruction.in" className="hover:text-secondary">
                    info@shreeshyamconstruction.in
                  </a>
                </li>
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
                  <span>{SITE.address.full}</span>
                </li>
              </ul>

              <div className="mt-8 space-y-2 border-t border-white/10 pt-6 text-sm text-white/70">
                {SITE.businessHours.map((slot) => (
                  <div key={slot.day} className="flex justify-between gap-4">
                    <span>{slot.day}</span>
                    <span className="font-medium text-white">{slot.hours}</span>
                  </div>
                ))}
              </div>

              <Button
                as="a"
                href={SITE.mapDirectionsHref}
                target="_blank"
                rel="noreferrer"
                variant="outline"
                icon={Navigation}
                className="mt-8 w-full"
              >
                Get Directions
              </Button>
            </div>

            {/* Google Map */}
            <div className="mt-6 overflow-hidden rounded-3xl shadow-lg">
              <iframe
                title={`${SITE.name} location map`}
                src={SITE.mapEmbedSrc}
                width="100%"
                height="260"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[15%]"
              />
            </div>
          </motion.div>

          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="flex h-full min-h-[24rem] flex-col items-center justify-center rounded-3xl bg-white p-10 text-center shadow-sm">
                <CheckCircle2 className="h-12 w-12 text-success" aria-hidden="true" />
                <h3 className="mt-5 font-display text-xl font-semibold text-primary">
                  Message sent
                </h3>
                <p className="mt-2 max-w-sm text-sm text-ink/60">
                  Thank you for reaching out. Our team will contact you within
                  one business day.
                </p>
                <Button variant="solid" className="mt-6" onClick={() => setSubmitted(false)}>
                  Send another message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="grid grid-cols-1 gap-6 rounded-3xl bg-white p-8 shadow-sm sm:grid-cols-2 sm:p-10"
              >
                {FIELDS.map((field) => (
                  <div key={field.name} className="relative">
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      value={values[field.name] || ""}
                      onChange={handleChange}
                      placeholder=" "
                      aria-invalid={Boolean(errors[field.name])}
                      aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                      className={cn(
                        "peer w-full rounded-xl border bg-surface px-4 pb-2.5 pt-6 text-sm text-ink outline-none transition-colors focus:border-secondary",
                        errors[field.name] ? "border-red-400" : "border-primary/10"
                      )}
                    />
                    <label
                      htmlFor={field.name}
                      className="pointer-events-none absolute left-4 top-4 text-sm text-ink/40 transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-secondary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
                    >
                      {field.label}
                    </label>
                    {errors[field.name] && (
                      <p id={`${field.name}-error`} className="mt-1.5 text-xs text-red-500">
                        {errors[field.name]}
                      </p>
                    )}
                  </div>
                ))}

                <div className="relative sm:col-span-2">
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={values.message || ""}
                    onChange={handleChange}
                    placeholder=" "
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={cn(
                      "peer w-full resize-none rounded-xl border bg-surface px-4 pb-2.5 pt-6 text-sm text-ink outline-none transition-colors focus:border-secondary",
                      errors.message ? "border-red-400" : "border-primary/10"
                    )}
                  />
                  <label
                    htmlFor="message"
                    className="pointer-events-none absolute left-4 top-4 text-sm text-ink/40 transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-secondary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
                  >
                    Tell us about your project
                  </label>
                  {errors.message && (
                    <p id="message-error" className="mt-1.5 text-xs text-red-500">
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button type="submit" variant="solid" icon={Send} className="sm:col-span-2 sm:w-fit">
                  Send Message
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
