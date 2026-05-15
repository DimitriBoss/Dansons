import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, Video, MessageCircle, MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  const location = useLocation();

  if (location.pathname.startsWith('/dashboard')) {
    return null;
  }

  return (
    <footer className="bg-dark-950 pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[300px] bg-primary-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="page-container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group inline-flex">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 flex items-center justify-center shadow-glow-primary">
                <span className="text-white font-display font-bold text-sm">D</span>
              </div>
              <span className="text-xl font-display font-bold tracking-tight text-white">
                Dansons
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              La plateforme de référence pour réserver vos cours de danse. Découvrez des professeurs passionnés et rejoignez une communauté vibrante.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-primary-400 hover:bg-white/10 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-secondary-400 hover:bg-white/10 transition-colors">
                <Video className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-accent-400 hover:bg-white/10 transition-colors">
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Explorer</h3>
            <ul className="space-y-4">
              <li><Link to="/catalog" className="text-white/60 hover:text-white transition-colors text-sm">Tous les cours</Link></li>
              <li><Link to="/catalog?style=afro" className="text-white/60 hover:text-white transition-colors text-sm">Danse Afro</Link></li>
              <li><Link to="/catalog?style=hiphop" className="text-white/60 hover:text-white transition-colors text-sm">Hip-Hop</Link></li>
              <li><Link to="/catalog?style=contemporain" className="text-white/60 hover:text-white transition-colors text-sm">Contemporain</Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h3 className="text-white font-semibold mb-6">Plateforme</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-white/60 hover:text-white transition-colors text-sm">À propos</Link></li>
              <li><Link to="/register?role=teacher" className="text-white/60 hover:text-white transition-colors text-sm">Devenir professeur</Link></li>
              <li><Link to="/faq" className="text-white/60 hover:text-white transition-colors text-sm">FAQ</Link></li>
              <li><Link to="/contact" className="text-white/60 hover:text-white transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-400 shrink-0" />
                <span className="text-white/60 text-sm">123 Avenue de la Danse,<br />Cotonou, Bénin</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-secondary-400 shrink-0" />
                <a href="mailto:hello@dansons.fr" className="text-white/60 hover:text-white transition-colors text-sm">hello@dansons.fr</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent-400 shrink-0" />
                <a href="tel:+2290123456789" className="text-white/60 hover:text-white transition-colors text-sm">+229 01 23 45 67 89</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px w-full bg-white/5 mb-8" />
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Dansons. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-white/40 hover:text-white/80 transition-colors text-sm">Confidentialité</Link>
            <Link to="/terms" className="text-white/40 hover:text-white/80 transition-colors text-sm">CGU</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
