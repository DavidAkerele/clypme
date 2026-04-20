import { Camera, Eye, Zap, Globe, Download, Lock } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const features = [
  { icon: Camera, title: "Snap & Share", desc: "Capture moments and instantly share them with everyone at the event. No uploads, no waiting." },
  { icon: Eye, title: "Live Together", desc: "See what everyone's experiencing in real-time. One feed, infinite perspectives." },
  { icon: Zap, title: "Instant Access", desc: "One code. That's it. No accounts, no downloads, no friction. Just join and share." },
  { icon: Globe, title: "Be There Remotely", desc: "Can't make it? Follow along from anywhere and feel like you're there." },
  { icon: Download, title: "Keep Forever", desc: "All memories saved in one beautiful collection. Download anytime, cherish forever." },
  { icon: Lock, title: "Private & Secure", desc: "Your event, your rules. Only people with the code can see and share." },
];

const FeaturesSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation(0.1);

  return (
    <section className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-fade pointer-events-none" />
      <div className="gradient-blob bg-primary/30 w-[400px] h-[400px] -top-20 -left-20" />
      <div className="gradient-blob bg-primary/20 w-[500px] h-[500px] -bottom-40 -right-20" style={{ animationDelay: "5s" }} />
      <div className="container mx-auto max-w-6xl relative">
        <div ref={headerRef} className={`transition-all duration-700 ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 text-center">
            Why People Love Us
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-center mb-4 tracking-tight">
            Built for moments<br />
            <span className="text-gradient">that matter.</span>
          </h2>
          <p className="text-muted-foreground text-center mb-16 max-w-md mx-auto">
            Every feature designed with one goal: making shared memories effortless.
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className={`card-shine glow-on-hover group p-7 rounded-2xl bg-card/80 backdrop-blur-sm border border-border hover:border-primary/40 hover:-translate-y-2 transition-all duration-500 ${
                gridVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="relative w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                <div className="absolute inset-0 rounded-xl bg-primary/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Icon className="relative w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
