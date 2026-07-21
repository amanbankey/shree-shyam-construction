import { lazy, Suspense } from "react";
import Seo from "../components/Seo";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Services from "../sections/Services";

// Below-the-fold sections are lazy-loaded so the hero paints as fast as
// possible; each is wrapped in Suspense with an invisible, layout-safe
// fallback to avoid content jumping while the chunk streams in.
const WhyChooseUs = lazy(() => import("../sections/WhyChooseUs"));
const Portfolio = lazy(() => import("../sections/Portfolio"));
const ProcessTimeline = lazy(() => import("../sections/ProcessTimeline"));
const Testimonials = lazy(() => import("../sections/Testimonials"));
const Faq = lazy(() => import("../sections/Faq"));
const Contact = lazy(() => import("../sections/Contact"));

function SectionFallback() {
  return <div className="h-[40vh] w-full" aria-hidden="true" />;
}

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Seo breadcrumbs={[{ name: "Home", path: "/" }]} />
      <Hero />
      <About />
      <Services />
      <Suspense fallback={<SectionFallback />}>
        <WhyChooseUs />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Portfolio />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <ProcessTimeline />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Testimonials />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Faq />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Contact />
      </Suspense>
    </div>
  );
}
