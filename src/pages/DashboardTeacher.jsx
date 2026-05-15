import React, { useState } from 'react';
import { Plus, Settings, DollarSign, Users, PlayCircle, Star, Calendar as CalendarIcon, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import StatsCard from '../components/StatsCard';
import { teacherStats, teachers, courses, bookings } from '../data/mockData';
import { getCoursesByTeacher } from '../utils/helpers';
import { useAuth } from '../context/AuthContext';

export default function DashboardTeacher() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  
  // Mock login: on utilise le prof ID 1 (Aminata)
  const teacher = teachers[0]; 
  const myCourses = getCoursesByTeacher(courses, teacher.id);
  
  const stats = [
    { label: 'Revenus du mois', value: `${teacherStats.monthlyRevenue} XOF`, icon: 'DollarSign' },
    { label: 'Élèves inscrits', value: teacherStats.monthlyStudents, icon: 'Users' },
    { label: 'Cours actifs', value: myCourses.length, icon: 'PlayCircle' },
    { label: 'Note moyenne', value: `${teacherStats.averageRating}/5`, icon: 'Star' },
  ];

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
            <div className={`mx-auto rounded-2xl bg-gradient-to-br ${teacher.bgGradient} flex items-center justify-center font-bold text-white shadow-lg mb-2 transition-all duration-300 ${isSidebarExpanded ? 'w-20 h-20 text-2xl mb-4' : 'w-10 h-10 text-sm'}`}>
              {teacher.initials}
            </div>
            {isSidebarExpanded && (
              <div className="animate-fade-in-up">
                <h2 className="text-white font-bold truncate">{teacher.name}</h2>
                <p className="text-white/50 text-sm">Professeur</p>
              </div>
            )}
          </div>
          
          <nav className="flex-1 p-4 space-y-2">
            {[
              { id: 'overview', label: 'Vue d\'ensemble', icon: <DollarSign className="w-5 h-5" /> },
              { id: 'courses', label: 'Mes cours', icon: <PlayCircle className="w-5 h-5" /> },
              { id: 'schedule', label: 'Planning', icon: <CalendarIcon className="w-5 h-5" /> },
              { id: 'students', label: 'Mes élèves', icon: <Users className="w-5 h-5" /> },
              { id: 'settings', label: 'Paramètres', icon: <Settings className="w-5 h-5" /> },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                title={!isSidebarExpanded ? tab.label : ''}
                className={`w-full flex items-center ${isSidebarExpanded ? 'justify-start px-4' : 'justify-center px-0'} py-3 rounded-xl transition-all ${
                  activeTab === tab.id 
                    ? 'bg-primary-500/20 text-primary-300 shadow-glow-primary/20' 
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
        {activeTab === 'overview' && (
          <div className="animate-fade-in-up">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-display font-bold text-white">Bonjour, {teacher.name.split(' ')[0]} 👋</h1>
              <button className="btn-primary flex items-center gap-2 text-sm px-4 py-2">
                <Plus className="w-4 h-4" /> Nouveau cours
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {stats.map((stat, idx) => (
                <StatsCard key={idx} stat={stat} />
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Prochains cours */}
              <div className="glass-card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-white">Prochaines sessions</h3>
                  <Link to="#" className="text-primary-400 text-sm hover:text-primary-300">Voir tout</Link>
                </div>
                <div className="space-y-4">
                  {myCourses.slice(0, 3).map(course => (
                    <div key={course.id} className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-dark-950 flex flex-col items-center justify-center border border-white/10">
                          <span className="text-xs text-white/50 uppercase">Mai</span>
                          <span className="text-lg font-bold text-white">16</span>
                        </div>
                        <div>
                          <h4 className="text-white font-medium">{course.title}</h4>
                          <p className="text-white/50 text-sm">
                            {course.schedule[0].time} - {course.enrolledStudents}/{course.maxStudents} élèves
                          </p>
                        </div>
                      </div>
                      <button className="text-white/40 hover:text-white"><Settings className="w-5 h-5" /></button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dernières réservations */}
              <div className="glass-card p-6">
                <h3 className="text-xl font-bold text-white mb-6">Dernières réservations</h3>
                <div className="space-y-4">
                  {bookings.slice(0,4).map((booking, i) => (
                    <div key={i} className="flex items-center justify-between p-3 border-b border-white/5 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/80">
                          👤
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">Nouvelle réservation</p>
                          <p className="text-white/50 text-xs">Pour {myCourses[0]?.title} • Il y a 2h</p>
                        </div>
                      </div>
                      <span className="badge bg-green-500/20 text-green-400 border-green-500/30">Confirmé</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab !== 'overview' && (
          <div className="animate-fade-in-up glass-card p-12 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Section en construction</h2>
            <p className="text-white/60 mb-8">La section "{activeTab}" sera disponible très bientôt.</p>
            <button onClick={() => setActiveTab('overview')} className="btn-secondary">Retour à l'accueil</button>
          </div>
        )}
      </main>
    </div>
  );
}
