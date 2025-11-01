import { Button } from "@/components/ui/button";
import { MapPin, Truck } from "lucide-react";
import heroImage from "@/assets/hero-transport.jpg";

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Transport et logistique Tambacounda" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/70" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6">
            <Truck className="h-8 w-8 text-primary" />
            <span className="text-primary font-semibold text-lg">SONDEVTRANS</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Connectons 
            <span className="text-primary"> Tambacounda</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-2xl">
            La plateforme intelligente qui digitalise le transport et la logistique, 
            reliant zones rurales et urbaines pour une mobilité accessible à tous.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button size="lg" className="text-lg px-8">
              Commencer maintenant
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8">
              En savoir plus
            </Button>
          </div>

          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-secondary" />
              <span className="text-muted-foreground">Couverture régionale complète</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-secondary" />
              <span className="text-muted-foreground">Transport fiable et sécurisé</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
