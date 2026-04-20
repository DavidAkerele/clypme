import InfiniteGallery from "@/components/ui/3d-gallery-photography";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { ChevronUp, ChevronDown } from "lucide-react";
import { useRef } from "react";

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&auto=format&fit=crop&q=60", alt: "Concert crowd" },
  { src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=60", alt: "Festival lights" },
  { src: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600&auto=format&fit=crop&q=60", alt: "Party crowd" },
  { src: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&auto=format&fit=crop&q=60", alt: "Stage performance" },
  { src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=60", alt: "Dancing crowd" },
  { src: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&auto=format&fit=crop&q=60", alt: "Music festival" },
  { src: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&auto=format&fit=crop&q=60", alt: "DJ set" },
  { src: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&auto=format&fit=crop&q=60", alt: "Event celebration" },
  { src: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=600&auto=format&fit=crop&q=60", alt: "Night club" },
  { src: "https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=600&auto=format&fit=crop&q=60", alt: "Laser show" },
  { src: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&auto=format&fit=crop&q=60", alt: "Crowd cheering" },
  { src: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600&auto=format&fit=crop&q=60", alt: "Festival stage" },
  { src: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=60", alt: "Concert lights" },
  { src: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=600&auto=format&fit=crop&q=60", alt: "Party atmosphere" },
  { src: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&auto=format&fit=crop&q=60", alt: "Live music" },
  { src: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&auto=format&fit=crop&q=60", alt: "Outdoor festival" },
];

const GallerySection = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const sectionRef = useRef<HTMLElement>(null);

  const scrollToHero = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollPastGallery = () => {
    if (sectionRef.current) {
      const bottom = sectionRef.current.getBoundingClientRect().bottom + window.scrollY;
      window.scrollTo({ top: bottom, behavior: "smooth" });
    }
  };

  return (
    <section ref={sectionRef} className="py-20 px-6 bg-secondary/20 overflow-hidden relative">
      <div className="container mx-auto max-w-6xl">
        <div
          ref={ref}
          className={`text-center mb-8 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-4">
            Explore the Vibe
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            Moments in<br />
            <span className="text-gradient">motion.</span>
          </h2>
        </div>

        <div className={`transition-all duration-1000 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
          <InfiniteGallery
            images={galleryImages}
            className="h-[500px] w-full rounded-2xl overflow-hidden border border-border"
            speed={1}
            visibleCount={12}
          />
        </div>
      </div>

      {/* Mobile navigation buttons - Repositioned for context */}
      <div className="md:hidden absolute bottom-4 right-4 z-10 flex gap-2">
        <button
          onClick={scrollToHero}
          className="w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm text-primary border border-primary/20 shadow-lg flex items-center justify-center active:scale-95 transition-all"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
        <button
          onClick={scrollPastGallery}
          className="w-12 h-12 rounded-full bg-background/80 backdrop-blur-sm text-primary border border-primary/20 shadow-lg flex items-center justify-center active:scale-95 transition-all"
          aria-label="Scroll past gallery"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
};

export default GallerySection;
