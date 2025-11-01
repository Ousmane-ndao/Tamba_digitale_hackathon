import { Handshake, Building2, Truck, Users } from "lucide-react";

const partnerTypes = [
  {
    icon: Building2,
    title: "Coopératives Agricoles",
    count: "15+",
    description: "Partenariats avec les principales coopératives de la région"
  },
  {
    icon: Truck,
    title: "Transporteurs",
    count: "50+",
    description: "Réseau de transporteurs professionnels vérifiés"
  },
  {
    icon: Users,
    title: "Communautés Locales",
    count: "100+",
    description: "Villages et communautés connectés à notre réseau"
  },
  {
    icon: Handshake,
    title: "Entreprises",
    count: "30+",
    description: "Partenaires commerciaux et institutionnels"
  }
];

const Partners = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Notre Réseau de Partenaires
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Un écosystème collaboratif pour une mobilité inclusive
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {partnerTypes.map((partner, index) => (
            <div
              key={index}
              className="text-center group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full group-hover:scale-110 transition-transform">
                  <partner.icon className="h-10 w-10 text-primary-foreground" />
                </div>
                <div className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground font-bold text-sm px-3 py-1 rounded-full">
                  {partner.count}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2">{partner.title}</h3>
              <p className="text-sm text-muted-foreground">{partner.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-card border-2 border-primary/20 rounded-2xl p-8 max-w-2xl">
            <Handshake className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-3">Devenez Partenaire</h3>
            <p className="text-muted-foreground mb-6">
              Rejoignez notre réseau et participez à la transformation du transport dans la région de Tambacounda
            </p>
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
              Devenir partenaire
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
