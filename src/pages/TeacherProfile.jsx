import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Users, PlayCircle, MapPin, Award, CheckCircle, ArrowLeft } from 'lucide-react';
import { teachers, courses, danceStyles } from '../data/mockData';
import { getCoursesByTeacher } from '../utils/helpers';
import CourseCard from '../components/CourseCard';

export default function TeacherProfile() {
  const { id } = useParams();
  const teacher = teachers.find(t => t.id === parseInt(id));

  if (!teacher) {
    return <div className="min-h-screen pt-32 text-center text-white">Professeur introuvable.</div>;
  }

  const teacherCourses = getCoursesByTeacher(courses, teacher.id);

  return (
    <div className="min-h-screen pt-20 pb-24">
      {/* Profil Header */}
      <div className="relative pt-12 pb-24 overflow-hidden">
        {/* Background abstrait */}
        <div className={`absolute top-0 left-0 w-full h-64 bg-gradient-to-br ${teacher.bgGradient} opacity-20`}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 to-transparent"></div>
        
        <div className="page-container relative z-10">
          <Link to="/catalog" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Retour aux cours
          </Link>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
            {/* Avatar XL */}
            <div className="relative shrink-0">
              <div className={`w-40 h-40 md:w-48 md:h-48 rounded-3xl bg-gradient-to-br ${teacher.bgGradient} flex items-center justify-center text-5xl md:text-6xl font-bold text-white shadow-xl transform md:-rotate-3`}>
                {teacher.initials}
              </div>
              <div className="absolute -bottom-4 -right-4 bg-dark-950 rounded-full p-1.5 shadow-xl">
                <div className="bg-gradient-to-r from-accent-500 to-yellow-400 w-10 h-10 rounded-full flex items-center justify-center">
                  <Award className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>

            {/* Infos */}
            <div className="text-center md:text-left flex-1 mt-4 md:mt-0">
              <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-white">
                  {teacher.name}
                </h1>
                <div className="flex items-center justify-center gap-2 px-4 py-1.5 rounded-full glass border-white/10 w-fit mx-auto md:mx-0">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="font-bold text-white">{teacher.rating}</span>
                  <span className="text-white/60 text-sm">({teacher.reviewCount} avis)</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-6">
                {teacher.specialty.map(styleId => {
                  const style = danceStyles.find(s => s.id === styleId);
                  return (
                    <span key={styleId} className="badge bg-white/10 border-white/20 text-white">
                      {style?.emoji} {style?.name}
                    </span>
                  );
                })}
              </div>

              <div className="flex flex-wrap justify-center md:justify-start gap-6 text-white/70 mb-8">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary-400" />
                  <span>{teacher.studentCount} élèves</span>
                </div>
                <div className="flex items-center gap-2">
                  <PlayCircle className="w-5 h-5 text-secondary-400" />
                  <span>{teacher.courseCount} cours</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-accent-400" />
                  <span>{teacher.location}</span>
                </div>
              </div>

              <p className="text-white/80 text-lg leading-relaxed max-w-2xl text-balance">
                {teacher.bio}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="page-container mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content: Courses */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-display font-bold text-white">Les cours de {teacher.name.split(' ')[0]}</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {teacherCourses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>

            {teacherCourses.length === 0 && (
              <div className="glass p-8 text-center text-white/50 rounded-2xl">
                Ce professeur ne propose pas de cours actuellement.
              </div>
            )}
          </div>

          {/* Sidebar: Details */}
          <div className="lg:col-span-1 space-y-6">
            <div className="glass-strong rounded-3xl p-6 md:p-8">
              <h3 className="text-lg font-bold text-white mb-6">Certifications & Formations</h3>
              <ul className="space-y-4">
                {teacher.certifications.map((cert, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                    <span className="text-white/80">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass rounded-3xl p-6 text-center">
              <h3 className="text-lg font-bold text-white mb-2">Une question ?</h3>
              <p className="text-white/60 text-sm mb-6">Contactez {teacher.name.split(' ')[0]} pour plus d'informations sur ses cours.</p>
              <button className="btn-secondary w-full">Envoyer un message</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
