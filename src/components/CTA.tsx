import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-20">
      <div className="container px-4">
        <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-12 md:p-16 text-center text-primary-foreground">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Prêt à transformer votre mobilité ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-95">
            Rejoignez des milliers d'utilisateurs qui font confiance à SONDEVTRANS 
            pour leurs besoins de transport et logistique
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              className="text-lg px-8"
            >
              Inscription gratuite
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              <Phone className="mr-2 h-5 w-5" />
              Nous contacter
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
