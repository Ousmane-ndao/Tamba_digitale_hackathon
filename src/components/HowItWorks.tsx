import { Smartphone, MapPin, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: Smartphone,
    title: "Réservez facilement",
    description: "Choisissez votre destination et le type de service via notre plateforme simple"
  },
  {
    icon: MapPin,
    title: "Suivi en temps réel",
    description: "Suivez votre transport ou livraison à chaque étape du trajet"
  },
  {
    icon: CheckCircle2,
    title: "Confirmez et payez",
    description: "Finalisez votre réservation avec des options de paiement flexibles"
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Comment ça fonctionne ?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trois étapes simples pour accéder à nos services de transport
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-1/2 w-full h-0.5 bg-border" />
              )}
              
              <div className="relative bg-card rounded-xl p-8 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 relative z-10">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                  {index + 1}
                </div>

                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
