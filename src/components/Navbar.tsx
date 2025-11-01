import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Truck, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Truck className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">SONDEVTRANS</span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("services")}
              className="text-foreground/80 hover:text-primary transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="text-foreground/80 hover:text-primary transition-colors"
            >
              Comment ça marche
            </button>
            <button
              onClick={() => scrollToSection("coverage")}
              className="text-foreground/80 hover:text-primary transition-colors"
            >
              Couverture
            </button>
            <button
              onClick={() => scrollToSection("testimonials")}
              className="text-foreground/80 hover:text-primary transition-colors"
            >
              Témoignages
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-foreground/80 hover:text-primary transition-colors"
            >
              FAQ
            </button>
            <Button>Commencer</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("services")}
                className="text-left py-2 text-foreground/80 hover:text-primary transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("how-it-works")}
                className="text-left py-2 text-foreground/80 hover:text-primary transition-colors"
              >
                Comment ça marche
              </button>
              <button
                onClick={() => scrollToSection("coverage")}
                className="text-left py-2 text-foreground/80 hover:text-primary transition-colors"
              >
                Couverture
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="text-left py-2 text-foreground/80 hover:text-primary transition-colors"
              >
                Témoignages
              </button>
              <button
                onClick={() => scrollToSection("faq")}
                className="text-left py-2 text-foreground/80 hover:text-primary transition-colors"
              >
                FAQ
              </button>
              <Button className="w-full">Commencer</Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
