import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const CTASection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="relative py-28 px-6 overflow-hidden">
      <div className="gradient-blob bg-primary/40 w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      <div
        ref={ref}
        className={`relative container mx-auto max-w-3xl text-center transition-all duration-700 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
      >
        <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-4">
          Ready to capture your next event?
        </p>
        <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
          Your next event<br />
          <span className="animated-gradient-text">starts here.</span>
        </h2>
        <p className="text-muted-foreground mb-10 max-w-md mx-auto">
          Join thousands of event hosts who trust ClypMe to capture their best moments.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 h-14 text-base font-semibold glow-primary hover:scale-105 transition-transform"
            asChild
          >
            <a href="https://tickets.clyp.me/" target="_blank" rel="noopener noreferrer">
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full px-8 h-14 text-base font-semibold border-border hover:bg-secondary hover:scale-105 transition-transform"
            asChild
          >
            <a href="mailto:support@clyp.me">Contact Support</a>
          </Button>
        </div>

        <p className="text-muted-foreground text-sm">✓ Setup in 30 seconds</p>
      </div>
    </section>
  );
};

export default CTASection;
