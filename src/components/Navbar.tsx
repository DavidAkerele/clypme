import { Button } from "@/components/ui/button";
const clypLogo = "/clypme-logo.webp";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 10);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "See How It Works", href: "#how-it-works" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-border/50" : "bg-transparent"}`}>
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <a href="https://tickets.clyp.me/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <img src={clypLogo} alt="ClypMe logo" className="w-10 h-10 rounded-xl" />
          <span className="text-foreground font-bold text-lg tracking-tight">ClypMe</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-3">
          {navLinks.map((link) => (
            <Button key={link.name} variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground" asChild>
              <a href={link.href}>{link.name}</a>
            </Button>
          ))}
          <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-5 animate-pulse-glow" asChild>
            <a href="https://tickets.clyp.me/" target="_blank" rel="noopener noreferrer">Get Started</a>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden items-center gap-2">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetHeader>
                <SheetTitle className="text-left flex items-center gap-2">
                  <img src={clypLogo} alt="ClypMe logo" className="w-8 h-8 rounded-lg" />
                  <span>ClypMe</span>
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Mobile navigation menu for ClypMe
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col gap-6 mt-12">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-lg font-medium text-foreground/70 hover:text-foreground transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <div className="h-px bg-border my-2" />
                <Button className="w-full bg-primary text-primary-foreground rounded-full" asChild>
                  <a href="https://tickets.clyp.me/" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)}>
                    Get Started
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
