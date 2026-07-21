import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Quote } from "lucide-react";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import StarRating from "../components/StarRating";
import { TESTIMONIALS } from "../constants/content";

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-primary py-24 text-white sm:py-32">
      <div className="blueprint-grid absolute inset-0 opacity-20" aria-hidden="true" />

      <Container className="relative">
        <SectionHeading
          eyebrow="DWG.06 / Testimonials"
          title="What our clients say"
          align="center"
          light
          className="max-w-2xl mx-auto text-center"
        />

        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 4500, disableOnInteraction: false }}
          pagination={{ clickable: true, el: ".testimonial-pagination" }}
          spaceBetween={24}
          loop
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="mt-16 pb-4"
        >
          {TESTIMONIALS.map((testimonial) => (
            <SwiperSlide key={testimonial.name} className="h-auto pb-2">
              <div className="glass-card flex h-full flex-col rounded-2xl p-7 transition-transform duration-300 hover:-translate-y-1">
                <Quote className="h-8 w-8 text-secondary/60" aria-hidden="true" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-white/80">
                  “{testimonial.quote}”
                </p>
                <StarRating rating={testimonial.rating} className="mt-5" />
                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="font-display text-sm font-semibold">{testimonial.name}</p>
                  <p className="text-xs text-white/50">{testimonial.role}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="testimonial-pagination mt-4 flex justify-center gap-2" />
      </Container>
    </section>
  );
}
