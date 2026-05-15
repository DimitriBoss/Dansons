import React, { useState } from 'react';
import { X, Calendar as CalendarIcon, Clock, CheckCircle } from 'lucide-react';
import { cn, formatTime } from '../utils/helpers';

export default function BookingModal({ isOpen, onClose, course }) {
  const [selectedSession, setSelectedSession] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleBook = () => {
    if (!selectedSession) return;
    setIsSubmitting(true);
    // Simuler un appel API
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  const handleClose = () => {
    setIsSuccess(false);
    setSelectedSession(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-dark-950/80 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative glass-strong w-full max-w-md rounded-3xl shadow-2xl border border-white/20 overflow-hidden transform transition-all animate-scale-in">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500" />
        
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors bg-white/5 p-2 rounded-full hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          {isSuccess ? (
            <div className="text-center py-8 animate-fade-in-up">
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                <CheckCircle className="w-10 h-10 text-green-400" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-2">Réservation confirmée !</h3>
              <p className="text-white/70 mb-8">
                Vous recevrez un email avec tous les détails pour votre cours de {course.title}.
              </p>
              <button onClick={handleClose} className="btn-primary w-full">
                Retour au catalogue
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-display font-bold text-white mb-2 pr-8">
                Réserver ce cours
              </h2>
              <p className="text-white/60 text-sm mb-6 pb-6 border-b border-white/10">
                {course.title} • {course.duration} min • {course.price} XOF
              </p>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
                  Sélectionnez un créneau
                </h3>
                <div className="space-y-3">
                  {course.schedule.map((session, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedSession(index)}
                      className={cn(
                        "w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-300",
                        selectedSession === index 
                          ? "bg-primary-500/20 border-primary-500/50 shadow-glow-primary" 
                          : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <CalendarIcon className={cn("w-5 h-5", selectedSession === index ? "text-primary-400" : "text-white/50")} />
                        <span className="text-white font-medium">{session.day}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className={cn("w-4 h-4", selectedSession === index ? "text-primary-400" : "text-white/50")} />
                        <span className="text-white/80">{formatTime(session.time)} - {formatTime(session.endTime)}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <button 
                className={cn(
                  "w-full flex items-center justify-center gap-2 transition-all duration-300",
                  selectedSession !== null 
                    ? "btn-primary" 
                    : "py-3 rounded-xl bg-white/5 text-white/40 cursor-not-allowed"
                )}
                disabled={selectedSession === null || isSubmitting}
                onClick={handleBook}
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                ) : (
                  `Confirmer et payer ${course.price} XOF`
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
