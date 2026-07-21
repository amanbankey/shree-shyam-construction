import { motion } from "framer-motion";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import { fadeUp, staggerContainer } from "../animations/variants";
import { SERVICES } from "../constants/services";

export default function Services() {
  return (
    <section id="services" className="relative bg-surface py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="DWG.02 / What We Do"
          title="Consultancy services built around your project"
          description="From the first drawing to the final NOC, every service a residential, commercial or industrial build needs — under one consultancy."
          align="center"
          className="max-w-2xl mx-auto text-center"
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={fadeUp}
                className="group relative overflow-hidden rounded-2xl border border-primary/5 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary/10"
              >
                <span
                  className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-secondary/5 transition-transform duration-500 group-hover:scale-150"
                  aria-hidden="true"
                />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-white transition-colors duration-300 group-hover:bg-accent group-hover:text-primary">
                  <Icon className="h-6 w-6 transition-transform duration-300 group-hover:rotate-6" aria-hidden="true" />
                </span>
                <h3 className="relative mt-6 font-display text-lg font-semibold text-primary">
                  {service.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-ink/65">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
