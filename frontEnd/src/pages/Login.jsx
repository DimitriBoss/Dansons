import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { teachers, currentUser } from '../data/mockData';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simuler connexion
    setTimeout(() => {
      setIsLoading(false);
      
      // Redirection simplifiée selon email (mock)
      if (email.includes('prof')) {
        const teacher = teachers[0];
        login({ role: 'teacher', name: teacher.name, initials: teacher.initials, email });
        navigate('/dashboard/teacher');
      } else {
        // Fallback dynamique ou utilisateur par défaut
        const isDemoClient = email === 'client@demo.com';
        const namePart = email.split('@')[0];
        const dynamicName = namePart.charAt(0).toUpperCase() + namePart.slice(1).replace('.', ' ');
        const dynamicInitials = dynamicName.substring(0, 2).toUpperCase();
        
        login({ 
          role: 'client', 
          name: isDemoClient ? currentUser.name : dynamicName, 
          initials: isDemoClient ? currentUser.initials : dynamicInitials, 
          email 
        });
        navigate('/dashboard/client');
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 flex flex-col justify-center relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 bg-dark-950">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      </div>

      <div className="page-container relative z-10 w-full max-w-md mx-auto animate-scale-in">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 shadow-glow-primary mb-6">
            <span className="text-white font-display font-bold text-3xl">D</span>
          </Link>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Rebonjour !</h1>
          <p className="text-white/60">Connectez-vous pour continuer sur Dansons.</p>
        </div>

        <div className="glass-strong rounded-3xl p-8 border border-white/10 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="w-5 h-5 text-white/40" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-glass pl-11"
                  placeholder="vous@email.com"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-white/80">Mot de passe</label>
                <a href="#" className="text-xs text-primary-400 hover:text-primary-300">Oublié ?</a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-white/40" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-glass pl-11"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn-primary w-full flex items-center justify-center mt-6"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
              ) : (
                <>Se connecter <ArrowRight className="w-4 h-4 ml-2" /></>
              )}
            </button>
          </form>

          <div className="mt-8 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-[#120D23] text-white/40">Ou</span>
            </div>
          </div>

          <div className="mt-6 text-center text-sm text-white/60">
            Astuce démo : Utilisez 'prof@demo' pour voir le dashboard prof, autre chose pour le dashboard client.
          </div>
        </div>

        <p className="text-center mt-8 text-white/60 text-sm">
          Pas encore de compte ?{' '}
          <Link to="/register" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
            Créer un compte
          </Link>
        </p>
      </div>
    </div>
  );
}
