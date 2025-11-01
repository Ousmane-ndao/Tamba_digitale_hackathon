import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      toast({
        title: "Inscription réussie !",
        description: "Merci de votre intérêt. Vous recevrez nos actualités prochainement.",
      });
      setTimeout(() => {
        setEmail("");
        setIsSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section className="py-20">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-8 md:p-12 border-2 border-primary/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Left side - Content */}
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-6">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Restez Informé
              </h2>
              <p className="text-muted-foreground mb-6">
                Recevez nos dernières actualités, offres spéciales et conseils pour optimiser vos déplacements et livraisons.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-secondary" />
                  <span>Nouvelles zones de couverture</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-secondary" />
                  <span>Promotions exclusives</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-secondary" />
                  <span>Conseils logistiques</span>
                </li>
              </ul>
            </div>

            {/* Right side - Form */}
            <div>
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Adresse email
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="votre@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full"
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full">
                    S'inscrire à la newsletter
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Nous respectons votre vie privée. Pas de spam, désinscription facile.
                  </p>
                </form>
              ) : (
                <div className="text-center py-8 animate-fade-in">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-secondary/20 rounded-full mb-4">
                    <CheckCircle2 className="h-10 w-10 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Merci !</h3>
                  <p className="text-muted-foreground">
                    Votre inscription a été confirmée
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
