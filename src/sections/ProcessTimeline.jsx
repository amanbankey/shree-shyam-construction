import { motion } from "framer-motion";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import { fadeUp, staggerContainer } from "../animations/variants";
import { PROCESS_STEPS } from "../constants/siteConfig";

export default function ProcessTimeline() {
  return (
    <section id="process" className="bg-surface py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="DWG.05 / Our Process"
          title="From first sketch to handover"
          description="Six clearly defined stages keep every project accountable and on schedule."
          align="center"
          className="max-w-2xl mx-auto text-center"
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="relative mt-16 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent lg:block"
            aria-hidden="true"
          />

          {PROCESS_STEPS.map((step, index) => (
            <motion.div key={step.code} variants={fadeUp} className="relative">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-white ring-4 ring-surface">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                  {step.code}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-primary">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
