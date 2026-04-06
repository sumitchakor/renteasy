import { Car } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t bg-card">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-ocean">
              <Car className="h-4 w-4 text-primary-foreground" />
            </div>
            RentEasy
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">Making vehicle rentals easy and affordable for travelers across India's top tourist destinations.</p>
        </div>
        <div>
          <h4 className="mb-3 font-display font-semibold text-foreground">Destinations</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Goa</li><li>Manali</li><li>Jaipur</li><li>Pondicherry</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-display font-semibold text-foreground">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>About Us</li><li>Partner With Us</li><li>Careers</li><li>Blog</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-display font-semibold text-foreground">Support</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Help Center</li><li>Safety</li><li>Terms of Service</li><li>Privacy Policy</li>
          </ul>
        </div>
      </div>
      <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
        © 2026 RentEasy. College Mini Project — All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
