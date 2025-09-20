import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/shared/Header';
import Sidebar from '../components/shared/Sidebar';
import StatCard from '../components/dashboard/StatCard';
import AppointmentsList from '../components/dashboard/AppointmentsList';
import AnalyticsChart from '../components/dashboard/AnalyticsChart';
import CalendarView from '../components/dashboard/CalendarView';
import ClientsList from '../components/dashboard/ClientsList';
import { appointmentsData, clientsData, statsData } from '../data/mockData';

const Dashboard: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  
  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    // Handle window resize
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Get upcoming appointments (today and future)
  const today = new Date();
  const upcomingAppointments = appointmentsData
    .filter(appointment => appointment.date >= today)
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 5);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-16 h-16 rounded-full border-t-4 border-b-4 border-blue-500 animate-spin mx-auto"></div>
          <h1 className="mt-4 text-xl font-medium text-gray-800">Chargement du tableau de bord...</h1>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar for desktop */}
      <motion.div 
        className="hidden lg:block lg:w-64 h-full"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Sidebar isMobile={isMobile} setMobileMenuOpen={setIsMobileMenuOpen} />
      </motion.div>
      
      {/* Mobile sidebar overlay */}
      {isMobileMenuOpen && (
        <motion.div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      
      {/* Mobile sidebar */}
      <motion.div 
        className={`fixed top-0 left-0 h-full w-64 z-50 lg:hidden ${isMobileMenuOpen ? 'block' : 'hidden'}`}
        initial={{ x: -100 }}
        animate={{ x: isMobileMenuOpen ? 0 : -100 }}
        transition={{ duration: 0.3 }}
      >
        <Sidebar isMobile={isMobile} setMobileMenuOpen={setIsMobileMenuOpen} />
      </motion.div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header toggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-7xl mx-auto"
          >
            {/* Welcome message */}
            <motion.div 
              variants={fadeInUpVariants} 
              className="mb-6"
            >
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Bonjour, Marie 👋</h1>
              <p className="text-gray-600 mt-1">Voici le récapitulatif de votre activité</p>
            </motion.div>

            {/* Stats cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
              {statsData.map((stat, index) => (
                <StatCard
                  key={stat.name}
                  title={stat.name}
                  value={stat.value}
                  icon={stat.icon}
                  color={stat.color}
                  change={stat.change}
                  suffix={stat.name === 'Revenus du mois' ? ' €' : stat.name === 'Taux d\'occupation' ? '%' : ''}
                  index={index}
                />
              ))}
            </div>

            {/* Middle section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <motion.div 
                variants={fadeInUpVariants} 
                className="lg:col-span-2"
              >
                <AnalyticsChart />
              </motion.div>
              <motion.div 
                variants={fadeInUpVariants}
              >
                <CalendarView />
              </motion.div>
            </div>

            {/* Bottom section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div 
                variants={fadeInUpVariants}
              >
                <AppointmentsList appointments={upcomingAppointments} />
              </motion.div>
              <motion.div 
                variants={fadeInUpVariants}
              >
                <ClientsList clients={clientsData} />
              </motion.div>
            </div>
            
            {/* Footer */}
            <motion.footer 
              variants={fadeInUpVariants}
              className="mt-10 text-center text-sm text-gray-500 pb-6"
            >
              <p>© 2025 RendezVous - Plateforme de gestion de rendez-vous</p>
              <div className="flex justify-center space-x-4 mt-2">
                <a href="#" className="hover:text-blue-600 transition-colors">Conditions générales</a>
                <a href="#" className="hover:text-blue-600 transition-colors">Confidentialité</a>
                <a href="#" className="hover:text-blue-600 transition-colors">Aide</a>
              </div>
            </motion.footer>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
