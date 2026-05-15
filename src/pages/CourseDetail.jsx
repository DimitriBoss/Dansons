import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, Users, MapPin, CheckCircle, ArrowLeft, Heart, Share2 } from 'lucide-react';
import { courses, teachers, reviews, danceStyles } from '../data/mockData';
import { getTeacherById } from '../utils/helpers';
import ReviewCard from '../components/ReviewCard';
import Calendar from '../components/Calendar';
import BookingModal from '../components/BookingModal';

export default function CourseDetail() {
  const { id } = useParams();
  const course = courses.find(c => c.id === parseInt(id));
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  if (!course) {
    return <div className="min-h-screen pt-32 text-center text-white">Cours introuvable.</div>;
  }

  const teacher = getTeacherById(teachers, course.teacherId);
  const courseReviews = reviews.filter(r => r.courseId === course.id);
  const style = danceStyles.find(s => s.id === course.style);

  return (
    <div className="min-h-screen pt-20 pb-24">
      {/* Hero Banner */}
      <div className="relative h-[40vh] md:h-[50vh] w-full overflow-hidden mb-12">
        <div className={`absolute inset-0 bg-gradient-to-br ${style?.color || 'from-primary-900 to-secondary-900'} opacity-30`}></div>
        <div className="absolute inset-0 bg-mesh opacity-60 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/60 to-transparent"></div>
        
        <div className="absolute inset-0 flex items-end">
          <div className="page-container w-full pb-12 animate-slide-up">
            <Link to="/catalog" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Retour au catalogue
            </Link>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <span className="badge-primary mb-4">{style?.emoji} {style?.name}</span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-black text-white mb-4 tracking-tight text-balance">
                  {course.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm md:text-base">
                  <div className="flex items-center gap-1.5">
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    <span className="font-bold text-white">{course.rating}</span>
                    <span>({course.reviewCount} avis)</span>
                  </div>
                  <span className="hidden md:block">•</span>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-5 h-5 text-secondary-400" />
                    <span>{course.level === 'tous' ? 'Tous niveaux' : course.level}</span>
                  </div>
                  <span className="hidden md:block">•</span>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-5 h-5 text-accent-400" />
                    <span>{course.location}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="w-12 h-12 rounded-xl glass flex items-center justify-center text-white hover:text-secondary-400 hover:bg-white/10 transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="w-12 h-12 rounded-xl glass flex items-center justify-center text-white hover:text-primary-400 hover:bg-white/10 transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Description */}
            <section className="animate-fade-in-up">
              <h2 className="text-2xl font-display font-bold text-white mb-4">À propos de ce cours</h2>
              <p className="text-white/80 text-lg leading-relaxed mb-8 text-balance">
                {course.description}
              </p>
              
              <h3 className="text-lg font-bold text-white mb-4">Ce que vous allez y gagner</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                    <span className="text-white/80">{benefit}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Teacher Info */}
            <section className="animate-fade-in-up">
              <h2 className="text-2xl font-display font-bold text-white mb-6">Votre professeur</h2>
              <div className="glass-card p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start gap-6">
                <div className={`w-24 h-24 shrink-0 rounded-2xl bg-gradient-to-br ${teacher?.bgGradient} flex items-center justify-center text-3xl font-bold text-white shadow-lg`}>
                  {teacher?.initials}
                </div>
                <div className="text-center md:text-left flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">{teacher?.name}</h3>
                  <p className="text-primary-300 font-medium text-sm mb-4">{teacher?.experience} d'expérience</p>
                  <p className="text-white/70 mb-6 line-clamp-3 text-sm md:text-base">
                    {teacher?.bio}
                  </p>
                  <Link to={`/teacher/${teacher?.id}`} className="btn-secondary inline-flex text-sm py-2 px-4">
                    Voir le profil complet
                  </Link>
                </div>
              </div>
            </section>

            {/* Reviews */}
            <section className="animate-fade-in-up">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-display font-bold text-white">Avis des élèves</h2>
                <div className="flex items-center gap-2">
                  <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                  <span className="text-2xl font-bold text-white">{course.rating}</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {courseReviews.slice(0,4).map(review => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
              {courseReviews.length > 4 && (
                <button className="w-full mt-6 py-3 rounded-xl border border-white/10 text-white/70 hover:bg-white/5 hover:text-white transition-colors">
                  Voir tous les avis ({course.reviewCount})
                </button>
              )}
            </section>
          </div>

          {/* Sticky Sidebar / Booking */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <div className="glass-strong rounded-3xl p-6 md:p-8 shadow-glow-primary/20 animate-slide-up">
                <div className="flex items-baseline gap-2 mb-6 border-b border-white/10 pb-6">
                  <span className="text-4xl font-display font-black text-white">{course.price} XOF</span>
                  <span className="text-white/50">/ séance</span>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">Durée</span>
                    <span className="text-white font-medium">{course.duration} min</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">Places dispo.</span>
                    <span className="text-accent-400 font-medium">{course.maxStudents - course.enrolledStudents} places</span>
                  </div>
                </div>

                <button 
                  onClick={() => setIsBookingModalOpen(true)}
                  className="btn-primary w-full text-lg py-4 mb-4"
                >
                  Réserver maintenant
                </button>
                <p className="text-center text-xs text-white/40">
                  Annulation gratuite jusqu'à 24h avant le cours.
                </p>
              </div>

              {/* Mini Calendar for availability info */}
              <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <Calendar 
                  selectedDate={selectedDate}
                  onDateSelect={setSelectedDate}
                  availableDates={[16, 17, 23, 24]} // Mock
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
        course={course}
      />
    </div>
  );
}
