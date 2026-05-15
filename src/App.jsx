import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { AuthProvider } from './context/AuthContext';

// Pages
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import CourseDetail from './pages/CourseDetail';
import TeacherProfile from './pages/TeacherProfile';
import TeachersCatalog from './pages/TeachersCatalog';
import DashboardTeacher from './pages/DashboardTeacher';
import DashboardClient from './pages/DashboardClient';
import Login from './pages/Login';
import Register from './pages/Register';

// Composant pour scroller en haut à chaque changement de page
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-dark-950 font-sans text-white">
        <Navbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/course/:id" element={<CourseDetail />} />
            <Route path="/teachers" element={<TeachersCatalog />} />
            <Route path="/teacher/:id" element={<TeacherProfile />} />
            <Route path="/dashboard/teacher" element={<DashboardTeacher />} />
            <Route path="/dashboard/client" element={<DashboardClient />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Fallback */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
    </AuthProvider>
  );
}

export default App;
