import React, { useState } from 'react';
import { Heart, Calendar as CalendarIcon, Clock, Award, History, Settings, LogOut, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { currentUser, courses, bookings } from '../data/mockData';
import CourseCard from '../components/CourseCard';
import { getRelativeDate } from '../utils/helpers';
import { useAuth } from '../context/AuthContext';

export default function DashboardClient() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('bookings');
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  
  const favoriteCourses = courses.filter(c => currentUser.favorites.includes(c.id));
  
  // Séparer les réservations à venir et passées
  const now = new Date('2026-05-15');
  const upcomingBookings = bookings.filter(b => new Date(b.date) >= now);
  const pastBookings = bookings.filter(b => new Date(b.date) < now);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="h-screen pt-20 flex flex-col md:flex-row overflow-hidden">
      {/* Sidebar */}
      <aside className={`transition-all duration-300 glass-strong border-r border-white/10 h-full flex flex-col relative z-20 ${isSidebarExpanded ? 'w-full md:w-64' : 'w-full md:w-20'}`}>
        {/* Toggle Button on Border */}
        <button 
          onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
          className="hidden md:flex absolute -right-3 top-12 w-6 h-6 bg-primary-500 hover:bg-primary-400 rounded-full items-center justify-center text-white shadow-glow-primary z-50 transition-all border border-white/20"
          title={isSidebarExpanded ? "Réduire" : "Étendre"}
        >
          {isSidebarExpanded ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
        </button>

        <div className="flex flex-col h-full overflow-y-auto hidden-scrollbar">
          <div className="p-4 md:p-6 border-b border-white/10 text-center flex flex-col items-center">
            <div className={`mx-auto rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow-lg mb-2 transition-all duration-300 ${isSidebarExpanded ? 'w-20 h-20 text-2xl mb-4' : 'w-10 h-10 text-sm'}`}>
              {currentUser.initials}
            </div>
            {isSidebarExpanded && (
              <div className="animate-fade-in-up">
                <h2 className="text-white font-bold truncate">{currentUser.name}</h2>
                <p className="text-white/50 text-sm">Membre depuis {new Date(currentUser.memberSince).getFullYear()}</p>
              </div>
            )}
          </div>
          
          <nav className="flex-1 p-4 space-y-2">
            {[
              { id: 'bookings', label: 'Mes réservations', icon: <CalendarIcon className="w-5 h-5" /> },
              { id: 'favorites', label: 'Mes favoris', icon: <Heart className="w-5 h-5" /> },
              { id: 'history', label: 'Historique', icon: <History className="w-5 h-5" /> },
              { id: 'settings', label: 'Mon compte', icon: <Settings className="w-5 h-5" /> },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                title={!isSidebarExpanded ? tab.label : ''}
                className={`w-full flex items-center ${isSidebarExpanded ? 'justify-start px-4' : 'justify-center px-0'} py-3 rounded-xl transition-all ${
                  activeTab === tab.id 
                    ? 'bg-secondary-500/20 text-secondary-300 shadow-glow-secondary/20' 
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex-shrink-0">{tab.icon}</div>
                {isSidebarExpanded && <span className="font-medium ml-3 truncate">{tab.label}</span>}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-white/10">
            <button 
              onClick={handleLogout}
              title={!isSidebarExpanded ? "Déconnexion" : ''}
              className={`w-full flex items-center ${isSidebarExpanded ? 'justify-start px-4' : 'justify-center px-0'} py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-colors`}
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {isSidebarExpanded && <span className="font-medium ml-3 truncate">Déconnexion</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-full overflow-y-auto p-6 lg:p-10 hidden-scrollbar pb-24">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
          <h1 className="text-3xl font-display font-bold text-white">
            {activeTab === 'bookings' && 'Mes Réservations'}
            {activeTab === 'favorites' && 'Mes Favoris'}
            {activeTab === 'history' && 'Historique de cours'}
            {activeTab === 'settings' && 'Paramètres du compte'}
          </h1>
          
          <Link to="/catalog" className="btn-primary flex items-center gap-2 text-sm px-4 py-2">
            <Search className="w-4 h-4" /> Trouver un cours
          </Link>
        </div>

        {activeTab === 'bookings' && (
          <div className="animate-fade-in-up space-y-8">
            <section>
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                À venir ({upcomingBookings.length})
              </h2>
              
              {upcomingBookings.length > 0 ? (
                <div className="space-y-4">
                  {upcomingBookings.map(booking => {
                    const course = courses.find(c => c.id === booking.courseId);
                    if(!course) return null;
                    return (
                      <div key={booking.id} className="glass-card p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-6 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-1 h-full bg-secondary-500"></div>
                        
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-3 mb-2">
                            <span className="badge-secondary">{getRelativeDate(booking.date)}</span>
                            <span className="text-white/60 text-sm flex items-center gap-1"><Clock className="w-4 h-4" /> {booking.time} ({course.duration} min)</span>
                          </div>
                          <h3 className="text-xl font-bold text-white mb-1">{course.title}</h3>
                          <p className="text-white/60 text-sm mb-4">{course.location}</p>
                        </div>
                        
                        <div className="flex sm:flex-col gap-3 shrink-0">
                          <button className="btn-secondary py-2 px-4 text-sm w-full">Détails</button>
                          <button className="text-white/40 hover:text-red-400 text-sm font-medium transition-colors">Annuler</button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="glass p-8 text-center text-white/60 rounded-2xl">
                  Vous n'avez aucune réservation à venir.
                </div>
              )}
            </section>
          </div>
        )}

        {activeTab === 'favorites' && (
          <div className="animate-fade-in-up">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteCourses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
            {favoriteCourses.length === 0 && (
               <div className="glass p-12 text-center text-white/60 rounded-2xl">
                 Vous n'avez pas encore ajouté de cours à vos favoris.
               </div>
            )}
          </div>
        )}

        {(activeTab === 'history' || activeTab === 'settings') && (
          <div className="animate-fade-in-up glass-card p-12 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Section en construction</h2>
            <p className="text-white/60 mb-8">La section "{activeTab === 'history' ? 'Historique' : 'Paramètres'}" sera disponible très bientôt.</p>
          </div>
        )}
      </main>
    </div>
  );
}
