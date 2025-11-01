import { Users, Package, MapPin, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "10,000+",
    label: "Utilisateurs actifs",
    suffix: ""
  },
  {
    icon: Package,
    value: "50,000+",
    label: "Livraisons réussies",
    suffix: ""
  },
  {
    icon: MapPin,
    value: "25+",
    label: "Zones desservies",
    suffix: ""
  },
  {
    icon: TrendingUp,
    value: "98%",
    label: "Taux de satisfaction",
    suffix: ""
  }
];

const Stats = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-primary to-accent">
      <div className="container px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center text-primary-foreground animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-foreground/20 rounded-full mb-4">
                <stat.icon className="h-8 w-8" />
              </div>
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base opacity-90">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
