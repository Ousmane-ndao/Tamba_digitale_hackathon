import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Package, Network } from "lucide-react";
import agricultureIcon from "@/assets/agriculture-icon.jpg";
import passengerIcon from "@/assets/passenger-icon.jpg";
import networkIcon from "@/assets/network-icon.jpg";

const services = [
  {
    title: "Transport de Passagers",
    description: "Mobilité accessible et confortable pour tous les trajets ruraux-urbains",
    icon: Users,
    image: passengerIcon,
    features: ["Réservation simplifiée", "Trajets sécurisés", "Tarifs transparents"]
  },
  {
    title: "Logistique Agricole",
    description: "Solutions spécialisées pour le transport des produits agricoles vers les marchés",
    icon: Package,
    image: agricultureIcon,
    features: ["Transport réfrigéré", "Collecte en zone rurale", "Livraison garantie"]
  },
  {
    title: "Réseau Intelligent",
    description: "Plateforme connectée optimisant chaque trajet et chaque livraison",
    icon: Network,
    image: networkIcon,
    features: ["Suivi en temps réel", "Optimisation des routes", "Support 24/7"]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nos Solutions de Transport
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Des services adaptés aux besoins spécifiques de la région de Tambacounda
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                </div>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
