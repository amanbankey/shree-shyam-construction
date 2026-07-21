import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ShieldCheck, Award } from "lucide-react";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import {
  fadeUp,
  slideInLeft,
  slideInRight,
  staggerContainer,
} from "../animations/variants";
import { STATS, SITE } from "../constants/siteConfig";

export default function About() {
  const statsRef = useRef(null);
  const inView = useInView(statsRef, { once: true, amount: 0.4 });

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white py-24 sm:py-32"
    >
      <Container className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-primary/10">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80"
              alt="Site engineer reviewing architectural plans"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          <motion.div
            variants={fadeUp}
            custom={0.3}
            className="glass-card absolute -bottom-8 -right-4 flex items-center gap-4 rounded-2xl bg-primary p-5 text-white shadow-xl sm:-right-8"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-accent">
              <Award className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-xl font-bold">
                {SITE.rating} / 5
              </p>
              <p className="text-xs text-white/70">Client rating</p>
            </div>
          </motion.div>

          <div
            className="absolute -left-6 -top-6 h-24 w-24 rounded-2xl border-4 border-accent/30 -z-10 hidden sm:block"
            aria-hidden="true"
          />
        </motion.div>

        <motion.div
          variants={slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <SectionHeading
            eyebrow="DWG.00 / About Us"
            title="Engineering trust into every foundation we lay"
            className="max-w-none"
          />

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/70">
            Led by <strong className="text-primary">{SITE.owner}</strong>,{" "}
            {SITE.ownerTitle.toLowerCase()}, {SITE.name} has grown into a
            dependable name across {SITE.address.city} and the wider{" "}
            {SITE.address.state} region. We pair rigorous civil engineering with
            thoughtful architectural design — carrying every project from the
            first sketch to the final handover.
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-2xl bg-surface p-5">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-success"
              aria-hidden="true"
            />
            <p className="text-sm text-ink/70">
              Fully licensed consultancy covering architectural design,
              structural planning, government approvals and turnkey construction
              — under one roof.
            </p>
          </div>

          <motion.div
            ref={statsRef}
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4"
          >
            {STATS.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp}>
                <AnimatedStat
                  value={stat.value}
                  suffix={stat.suffix}
                  isActive={inView}
                />
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-ink/50 sm:text-sm">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

function AnimatedStat({ value, suffix, isActive }) {
  const [count, setCount] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!isActive) {
      setCount(0);
      return;
    }

    const duration = 2000;
    const frameRate = 60;
    const totalFrames = Math.round((duration / 1000) * frameRate);
    const increment = value / totalFrames;
    let current = 0;
    let frame = 0;

    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      frame += 1;
      current += increment;
      setCount(Math.min(Math.round(current), value));
      if (frame >= totalFrames) {
        clearInterval(intervalRef.current);
      }
    }, 1000 / frameRate);

    return () => clearInterval(intervalRef.current);
  }, [isActive, value]);

  return (
    <p className="font-display text-3xl font-bold text-primary sm:text-4xl">
      {count}
      {suffix}
    </p>
  );
}
