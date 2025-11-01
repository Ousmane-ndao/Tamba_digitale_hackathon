import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Comment réserver un transport ?",
    answer: "Vous pouvez réserver via notre plateforme en ligne ou par téléphone. Choisissez votre point de départ, destination, date et type de service. Vous recevrez une confirmation immédiate."
  },
  {
    question: "Quels sont les modes de paiement acceptés ?",
    answer: "Nous acceptons les paiements en espèces, mobile money (Orange Money, Wave, Free Money), et virements bancaires. Le paiement peut se faire à la réservation ou à la livraison selon le service choisi."
  },
  {
    question: "Comment suivre ma livraison agricole ?",
    answer: "Chaque livraison est équipée d'un système de suivi en temps réel. Vous recevrez des notifications SMS et pourrez suivre votre colis via notre plateforme avec un numéro de suivi unique."
  },
  {
    question: "Quelle est la durée moyenne d'une livraison ?",
    answer: "La durée varie selon la distance. Les livraisons urbaines prennent 2-4 heures, tandis que les trajets ruraux-urbains peuvent prendre 6-12 heures selon la zone. Nous garantissons le respect des délais annoncés."
  },
  {
    question: "Est-ce que mes produits sont assurés pendant le transport ?",
    answer: "Oui, tous nos transports incluent une assurance complète. En cas de dommage ou perte, vous serez indemnisé selon la valeur déclarée de vos produits."
  },
  {
    question: "Puis-je modifier ou annuler ma réservation ?",
    answer: "Oui, vous pouvez modifier ou annuler votre réservation jusqu'à 2 heures avant le départ prévu, sans frais. Pour les annulations tardives, des frais minimes peuvent s'appliquer."
  },
  {
    question: "Quels types de produits agricoles pouvez-vous transporter ?",
    answer: "Nous transportons tous types de produits agricoles : céréales, fruits, légumes, bétail, etc. Nous disposons de véhicules adaptés avec options de réfrigération pour les produits périssables."
  },
  {
    question: "Comment devenir chauffeur partenaire ?",
    answer: "Contactez-nous via notre formulaire ou par téléphone. Nous vérifierons vos documents (permis, assurance, véhicule) et vous formerons à l'utilisation de notre plateforme. Le processus prend environ 48 heures."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20">
      <div className="container px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
            <HelpCircle className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Questions Fréquentes
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tout ce que vous devez savoir sur nos services
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border rounded-lg px-6 bg-card hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="font-semibold pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
