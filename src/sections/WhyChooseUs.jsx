import { motion } from "framer-motion";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import { fadeUp, staggerContainer } from "../animations/variants";
import { WHY_CHOOSE_US } from "../constants/content";

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-primary py-24 text-white sm:py-32">
      <div className="blueprint-grid absolute inset-0 opacity-20" aria-hidden="true" />

      <Container className="relative">
        <SectionHeading
          eyebrow="DWG.03 / Why Choose Us"
          title="Reasons clients keep coming back"
          description="A 4.9-rated track record built on engineering discipline and straightforward communication."
          align="center"
          light
          className="max-w-2xl mx-auto text-center"
        />

        <motion.div
          variants={staggerContainer(0.07)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4"
        >
          {WHY_CHOOSE_US.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="glass-card group rounded-2xl p-6 text-center transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/15 text-secondary transition-colors group-hover:bg-accent group-hover:text-primary">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-sm font-semibold sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/60 sm:text-sm">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
