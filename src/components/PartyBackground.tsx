import { Music, Camera, Disc, Sparkles, PartyPopper, Wine } from "lucide-react";
import { useEffect, useState } from "react";

const PartyBackground = () => {
  const [elements, setElements] = useState<{ id: number; Icon: any; top: string; left: string; size: number; delay: string; duration: string; rotate: number }[]>([]);

  useEffect(() => {
    const icons = [Music, Camera, Disc, Sparkles, PartyPopper, Wine];
    const newElements = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      Icon: icons[Math.floor(Math.random() * icons.length)],
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: 20 + Math.random() * 40,
      delay: `${Math.random() * 10}s`,
      duration: `${20 + Math.random() * 30}s`,
      rotate: Math.random() * 360,
    }));
    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 opacity-[0.03] select-none">
      {elements.map((el) => (
        <div
          key={el.id}
          className="absolute animate-float"
          style={{
            top: el.top,
            left: el.left,
            animationDelay: el.delay,
            animationDuration: el.duration,
            transform: `rotate(${el.rotate}deg)`,
          }}
        >
          <el.Icon size={el.size} strokeWidth={1} />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
    </div>
  );
};

export default PartyBackground;
