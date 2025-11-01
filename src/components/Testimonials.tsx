import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Mamadou Diallo",
    role: "Agriculteur, Koumpentoum",
    content: "Grâce à SONDEVTRANS, mes produits agricoles arrivent frais sur les marchés de Tambacounda. Le service est ponctuel et fiable.",
    rating: 5
  },
  {
    name: "Aïssatou Sow",
    role: "Commerçante, Tambacounda",
    content: "J'utilise SONDEVTRANS pour mes déplacements professionnels. C'est pratique, sécurisé et les tarifs sont très raisonnables.",
    rating: 5
  },
  {
    name: "Ibrahima Sarr",
    role: "Coopérative Agricole, Goudiry",
    content: "La logistique agricole de SONDEVTRANS a transformé notre activité. Nous pouvons maintenant livrer nos produits dans toute la région efficacement.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ce que disent nos clients
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Des milliers d'utilisateurs font confiance à SONDEVTRANS chaque jour
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-all hover:-translate-y-1 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="pt-6">
                <Quote className="h-10 w-10 text-primary/20 mb-4" />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>

                <p className="text-muted-foreground mb-6 italic">
                  "{testimonial.content}"
                </p>

                <div className="border-t pt-4">
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
