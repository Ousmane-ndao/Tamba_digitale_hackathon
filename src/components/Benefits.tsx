import { Shield, Clock, Leaf, Users } from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Fiable et Sécurisé",
    description: "Partenaires vérifiés et assurance complète pour chaque trajet"
  },
  {
    icon: Clock,
    title: "Disponible 24/7",
    description: "Service accessible à tout moment pour répondre à vos besoins"
  },
  {
    icon: Leaf,
    title: "Écologique",
    description: "Optimisation des trajets pour réduire l'empreinte carbone"
  },
  {
    icon: Users,
    title: "Orienté Communauté",
    description: "Créé par et pour les habitants de Tambacounda"
  }
];

const Benefits = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Pourquoi choisir SONDEVTRANS ?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Une solution pensée pour les défis uniques de notre région
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="text-center group hover:scale-105 transition-transform"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-4 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
