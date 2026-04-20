import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const steps = [
  { num: "01", title: "Enter Code", desc: "Get the event code from the host. Scan QR or type it in." },
  { num: "02", title: "Capture", desc: "Take photos, shoot videos. Share your perspective." },
  { num: "03", title: "Celebrate", desc: "Everyone sees everything. One collective memory." },
];

const HowItWorksSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: stepsRef, isVisible: stepsVisible } = useScrollAnimation(0.1);

  return (
    <section id="how-it-works" className="relative py-28 px-6 bg-secondary/30 overflow-hidden">
      <div className="gradient-blob bg-primary/20 w-[500px] h-[500px] top-10 -right-32" style={{ animationDelay: "3s" }} />
      <div className="container mx-auto max-w-4xl relative">
        <div ref={headerRef} className={`transition-all duration-700 ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 text-center">
            How It Works
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 tracking-tight">
            Three steps.<br />
            <span className="text-gradient">Zero friction.</span>
          </h2>
        </div>

        <div ref={stepsRef} className="space-y-8">
          {steps.map(({ num, title, desc }, i) => (
            <div
              key={num}
              className={`group card-shine flex items-start gap-8 p-8 rounded-2xl bg-background/80 backdrop-blur-sm border border-border hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-500 ${
                stepsVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
              }`}
              style={{ transitionDelay: `${i * 200}ms` }}
            >
              <span className="text-5xl font-black text-primary/20 shrink-0 group-hover:text-primary group-hover:scale-110 transition-all duration-500">{num}</span>
              <div>
                <h3 className="text-2xl font-bold mb-2">{title}</h3>
                <p className="text-muted-foreground">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
