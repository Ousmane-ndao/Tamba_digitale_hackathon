import { Truck, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t">
      <div className="container px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Truck className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">SONDEVTRANS</span>
            </div>
            <p className="text-muted-foreground mb-4">
              Plateforme intelligente de transport et logistique 
              connectant les zones rurales et urbaines de Tambacounda.
            </p>
            <p className="text-sm text-muted-foreground">
              Digitaliser le secteur du transport informel pour une mobilité accessible à tous.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#services" className="hover:text-primary transition-colors">Nos services</a></li>
              <li><a href="#how-it-works" className="hover:text-primary transition-colors">Comment ça marche</a></li>
              <li><a href="#benefits" className="hover:text-primary transition-colors">Avantages</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Tambacounda, Sénégal</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>+221 XX XXX XX XX</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>contact@sondevtrans.sn</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} SONDEVTRANS. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
