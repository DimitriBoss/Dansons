import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, Lock, User, CheckCircle, ArrowRight } from 'lucide-react';
import { cn } from '../utils/helpers';

export default function Register() {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'teacher' ? 'teacher' : 'client';
  
  const [role, setRole] = useState(initialRole);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setRole(initialRole);
  }, [initialRole]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simuler inscription
    setTimeout(() => {
      setIsLoading(false);
      navigate(role === 'teacher' ? '/dashboard/teacher' : '/dashboard/client');
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-20 pb-12 flex flex-col justify-center relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 bg-dark-950">
        <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-secondary-500/10 rounded-full blur-[150px] pointer-events-none"></div>
      </div>

      <div className="page-container relative z-10 w-full max-w-md mx-auto animate-scale-in">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 shadow-glow-primary mb-6">
            <span className="text-white font-display font-bold text-3xl">D</span>
          </Link>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Rejoignez Dansons</h1>
          <p className="text-white/60">Sélectionnez votre profil pour commencer.</p>
        </div>

        <div className="glass-strong rounded-3xl p-8 border border-white/10 shadow-2xl">
          {/* Role Selection */}
          <div className="flex p-1 bg-white/5 rounded-xl mb-8">
            <button
              onClick={() => setRole('client')}
              className={cn(
                "flex-1 py-2 text-sm font-medium rounded-lg transition-all",
                role === 'client' ? "bg-white/10 text-white shadow-sm" : "text-white/50 hover:text-white/80"
              )}
            >
              Élève
            </button>
            <button
              onClick={() => setRole('teacher')}
              className={cn(
                "flex-1 py-2 text-sm font-medium rounded-lg transition-all",
                role === 'teacher' ? "bg-white/10 text-white shadow-sm" : "text-white/50 hover:text-white/80"
              )}
            >
              Professeur
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Nom complet</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="w-5 h-5 text-white/40" />
                </div>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="input-glass pl-11"
                  placeholder="Camille Dupont"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="w-5 h-5 text-white/40" />
                </div>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="input-glass pl-11"
                  placeholder="vous@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-white/80 mb-2">Mot de passe</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="w-5 h-5 text-white/40" />
                </div>
                <input
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="input-glass pl-11"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {role === 'teacher' && (
              <div className="p-4 rounded-xl bg-accent-500/10 border border-accent-500/20 flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
                <p className="text-sm text-accent-100">
                  En tant que professeur, vous pourrez créer vos cours et gérer vos réservations après validation de votre profil.
                </p>
              </div>
            )}

            <button 
              type="submit" 
              className={cn("w-full flex items-center justify-center mt-6 transition-all", role === 'teacher' ? 'btn-accent' : 'btn-primary')}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
              ) : (
                <>Créer mon compte {role === 'teacher' ? 'Professeur' : 'Élève'} <ArrowRight className="w-4 h-4 ml-2" /></>
              )}
            </button>
          </form>
        </div>

        <p className="text-center mt-8 text-white/60 text-sm">
          Déjà un compte ?{' '}
          <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}
