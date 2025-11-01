import { MapPin, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const zones = [
  "Tambacounda Centre",
  "Koumpentoum",
  "Goudiry",
  "Bakel",
  "Kidira",
  "Missirah",
  "Maka Colibantang",
  "Dialacoto",
  "Néttéboulou",
  "Sinthiou Malème",
  "Makacolibantang",
  "Koussanar"
];

const Coverage = () => {
  return (
    <section id="coverage" className="py-20">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Notre Zone de Couverture
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Un réseau étendu couvrant toute la région de Tambacounda et au-delà
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Map Visual */}
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                Région de Tambacounda
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-square bg-muted/50 rounded-lg flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <MapPin className="h-32 w-32 text-primary/20" />
                </div>
                <div className="relative z-10 text-center p-8">
                  <div className="text-4xl font-bold text-primary mb-2">25+</div>
                  <div className="text-lg font-semibold mb-4">Zones connectées</div>
                  <div className="flex justify-center gap-4 flex-wrap">
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className="w-3 h-3 bg-secondary rounded-full animate-pulse"
                        style={{ animationDelay: `${i * 0.2}s` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                Réseau en expansion continue pour mieux vous servir
              </p>
            </CardContent>
          </Card>

          {/* Zones List */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">Zones principales desservies</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {zones.map((zone, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0" />
                  <span className="text-sm font-medium">{zone}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-primary/10 rounded-lg">
              <p className="text-sm font-medium">
                <span className="text-primary">+ de nouvelles zones</span> ajoutées régulièrement selon la demande
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Coverage;
