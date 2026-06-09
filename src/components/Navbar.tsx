import { Link } from "react-router-dom";
import { Menu, X, Waves } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./Button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Kitesurflessen", path: "/lessen" },
    { name: "Privélessen", path: "/prive-les" },
    { name: "Kampen", path: "/kitesurfkamp" },
    { name: "Verhuur", path: "/verhuur" },
    { name: "Locaties", path: "/locaties" },
    { name: "Reviews", path: "/reviews" },
    { name: "Blog", path: "/blog" },
    { name: "FAQ", path: "/faq" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled
          ? "bg-white/80 backdrop-blur-md border-b border-gray-200 py-3 shadow-sm"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-primary-500 text-white flex items-center justify-center group-hover:bg-primary-600 transition-colors">
              <Waves className="w-6 h-6" />
            </div>
            <span className={cn(
               "text-xl font-bold font-heading tracking-tight",
               scrolled ? "text-text-main" : "text-text-main lg:text-white"
            )}>
              One2Kite
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <div className="flex items-center gap-4 xl:gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-accent-500",
                    scrolled ? "text-slate-600" : "text-slate-800 lg:text-white/90"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <Button variant={scrolled ? "primary" : "accent"}>
              Boek je les
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                 "p-2 rounded-md",
                 scrolled || isOpen ? "text-slate-900" : "text-white"
              )}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-xl py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block px-6 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-primary-500"
            >
              {link.name}
            </Link>
          ))}
          <div className="px-6 pt-4 pb-2">
             <Button variant="primary" className="w-full">
               Boek je les
             </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
