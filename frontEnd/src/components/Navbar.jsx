import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogIn, LayoutDashboard, LogOut } from 'lucide-react';
import { cn } from '../utils/helpers';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fermer le menu mobile lors d'un changement de route
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navRef = useRef();

  useGSAP(() => {
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    });
  });

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Cours', path: '/catalog' },
    { name: 'Professeurs', path: '/teachers' }, // Optionnel si on a une page dédiée ou ancre
  ];

  return (
    <nav
      ref={navRef}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'glass-strong py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="page-container flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 flex items-center justify-center shadow-glow-primary group-hover:scale-110 transition-transform">
            <span className="text-white font-display font-bold text-xl">D</span>
          </div>
          <span className="text-2xl font-display font-bold tracking-tight text-white">
            Dansons
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-white',
                  location.pathname === link.path ? 'text-white' : 'text-white/70'
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4 border-l border-white/10 pl-6">
            {user ? (
              <>
                <Link 
                  to={user.role === 'teacher' ? '/dashboard/teacher' : '/dashboard/client'} 
                  className="flex items-center gap-2 text-sm font-medium text-white hover:text-primary-400 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-xs font-bold shadow-md">
                    {user.initials}
                  </div>
                  <span className="hidden lg:block font-medium">{user.name}</span>
                </Link>
                <Link 
                  to={user.role === 'teacher' ? '/dashboard/teacher' : '/dashboard/client'}
                  className="hidden md:flex btn-primary py-2 px-4 text-sm items-center gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Tableau de bord
                </Link>
                <button 
                  onClick={handleLogout}
                  className="text-white/60 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
                  title="Se déconnecter"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-white/80 hover:text-white transition-colors flex items-center gap-2">
                  <LogIn className="w-4 h-4" />
                  Connexion
                </Link>
                <Link to="/register" className="btn-primary py-2 px-4 text-sm flex items-center gap-2">
                  <User className="w-4 h-4" />
                  S'inscrire
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          'absolute top-full left-0 right-0 glass-strong border-t border-white/10 overflow-hidden transition-all duration-300 md:hidden',
          isOpen ? 'max-h-[400px] py-4' : 'max-h-0'
        )}
      >
        <div className="page-container flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                'block py-2 text-base font-medium transition-colors hover:text-white',
                location.pathname === link.path ? 'text-white' : 'text-white/70'
              )}
            >
              {link.name}
            </Link>
          ))}
          <div className="h-px w-full bg-white/10 my-2" />
          <div className="flex flex-col gap-3 mt-2">
            {user ? (
              <>
                <Link 
                  to={user.role === 'teacher' ? '/dashboard/teacher' : '/dashboard/client'} 
                  className="btn-primary w-full text-center flex justify-center items-center gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Tableau de bord
                </Link>
                <button 
                  onClick={handleLogout}
                  className="btn-secondary w-full text-center flex justify-center items-center gap-2 text-white/70"
                >
                  <LogOut className="w-4 h-4" />
                  Se déconnecter
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary w-full text-center">
                  Connexion
                </Link>
                <Link to="/register" className="btn-primary w-full text-center">
                  S'inscrire
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
