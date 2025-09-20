import React from 'react';
import { motion } from 'framer-motion';
import { Appointment, statusColors, statusLabels } from '../../data/mockData';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface AppointmentsListProps {
  appointments: Appointment[];
}

const AppointmentsList: React.FC<AppointmentsListProps> = ({ appointments }) => {
  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 300,
        damping: 24
      }
    }
  };

  const formatTime = (date: Date) => {
    return format(date, 'HH:mm', { locale: fr });
  };

  const formatDate = (date: Date) => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return "Aujourd'hui";
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Demain';
    } else {
      return format(date, 'EEEE d MMMM', { locale: fr });
    }
  };

  return (
    <motion.div
      variants={listVariants}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-xl shadow-md p-5 h-full"
    >
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold text-gray-800">Prochains rendez-vous</h2>
        <button className="text-sm text-blue-600 hover:underline flex items-center">
          Voir tous <i className="fas fa-arrow-right ml-1"></i>
        </button>
      </div>

      <div className="space-y-4 max-h-[calc(100%-3rem)] overflow-auto">
        {appointments.map((appointment) => (
          <motion.div
            key={appointment.id}
            variants={itemVariants}
            className="border border-gray-100 rounded-lg p-4 hover:shadow-md transition-shadow relative"
          >
            {appointment.isNew && (
              <span className="absolute top-3 right-3 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                Nouveau
              </span>
            )}
            <div className="flex items-start">
              <div className="flex-shrink-0 mr-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-medium">
                  {appointment.clientName.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:justify-between">
                  <div>
                    <h4 className="text-gray-800 font-medium">{appointment.clientName}</h4>
                    <p className="text-gray-600 text-sm">{appointment.service}</p>
                  </div>
                  <div className="mt-2 sm:mt-0 flex items-center space-x-2">
                    <span className="text-sm text-gray-500">
                      <i className="fas fa-clock mr-1"></i> {appointment.duration} min
                    </span>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full flex items-center">
                    <i className="fas fa-calendar-day mr-1"></i> {formatDate(appointment.date)}
                  </span>
                  <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full flex items-center">
                    <i className="fas fa-clock mr-1"></i> {formatTime(appointment.date)}
                  </span>
                  <span className={`${statusColors[appointment.status]} text-white text-xs px-2 py-1 rounded-full`}>
                    {statusLabels[appointment.status]}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-3 flex justify-between pt-3 border-t border-gray-100">
              <button className="text-gray-600 hover:text-blue-600 text-sm flex items-center">
                <i className="fas fa-phone mr-1"></i> Appeler
              </button>
              <button className="text-gray-600 hover:text-blue-600 text-sm flex items-center">
                <i className="fas fa-envelope mr-1"></i> Email
              </button>
              <button className="text-gray-600 hover:text-blue-600 text-sm flex items-center">
                <i className="fas fa-calendar-alt mr-1"></i> Reprogrammer
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default AppointmentsList;
