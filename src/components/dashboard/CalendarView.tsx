import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { format, startOfWeek, addDays, startOfMonth, getDay, isSameDay } from 'date-fns';
import { fr } from 'date-fns/locale';
import { appointmentsData, Appointment, statusColors } from '../../data/mockData';

interface CalendarViewProps {
  className?: string;
}

const CalendarView: React.FC<CalendarViewProps> = ({ className = '' }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.2,
        duration: 0.5,
        ease: 'easeOut'
      }
    }
  };
  
  // Get dates for the current week
  const startOfTheWeek = startOfWeek(selectedDate, { weekStartsOn: 1 });
  const weekDays = [...Array(7)].map((_, i) => addDays(startOfTheWeek, i));
  
  // Get appointments for the selected date
  const todaysAppointments = appointmentsData.filter(appointment => 
    isSameDay(appointment.date, selectedDate)
  );
  
  // Format day name
  const formatDayName = (date: Date) => {
    return format(date, 'EEEEEE', { locale: fr }).toUpperCase();
  };
  
  // Format day number
  const formatDayNumber = (date: Date) => {
    return format(date, 'd');
  };
  
  // Check if date is today
  const isToday = (date: Date) => {
    return isSameDay(date, new Date());
  };
  
  // Check if date is selected
  const isSelected = (date: Date) => {
    return isSameDay(date, selectedDate);
  };
  
  // Format appointment time
  const formatAppointmentTime = (appointment: Appointment) => {
    return format(appointment.date, 'HH:mm');
  };
  
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className={`bg-white rounded-xl shadow-md p-5 h-full ${className}`}
    >
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold text-gray-800">Calendrier</h2>
        <button className="text-sm text-blue-600 hover:underline flex items-center">
          Vue mensuelle <i className="fas fa-arrow-right ml-1"></i>
        </button>
      </div>
      
      <div className="flex justify-between space-x-1 mb-4">
        {weekDays.map((day, index) => (
          <motion.button
            key={index}
            onClick={() => setSelectedDate(day)}
            className={`flex-1 p-2 rounded-lg flex flex-col items-center justify-center transition-colors ${
              isSelected(day)
                ? 'bg-blue-600 text-white'
                : isToday(day)
                  ? 'bg-blue-100 text-blue-800'
                  : 'hover:bg-gray-100'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-xs font-medium">{formatDayName(day)}</span>
            <span className={`text-lg ${isSelected(day) ? 'font-bold' : ''}`}>{formatDayNumber(day)}</span>
            
            {/* Dots indicating appointments */}
            <div className="flex mt-1 space-x-0.5">
              {appointmentsData.filter(a => isSameDay(a.date, day)).length > 0 && (
                <span 
                  className={`w-1.5 h-1.5 rounded-full ${isSelected(day) ? 'bg-white' : 'bg-blue-500'}`}
                ></span>
              )}
            </div>
          </motion.button>
        ))}
      </div>
      
      <div className="mt-4">
        <p className="text-sm text-gray-500 mb-3">
          {format(selectedDate, "EEEE d MMMM", { locale: fr })}
        </p>
        
        <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
          {todaysAppointments.length === 0 ? (
            <div className="text-center py-6">
              <i className="fas fa-calendar-day text-gray-300 text-3xl mb-2"></i>
              <p className="text-gray-500">Aucun rendez-vous pour cette journée</p>
            </div>
          ) : (
            todaysAppointments.map((appointment, index) => (
              <motion.div
                key={appointment.id}
                className="p-3 border border-gray-100 rounded-lg hover:shadow-sm transition-shadow"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center">
                  <div 
                    className={`w-1.5 h-10 rounded-full mr-3 ${statusColors[appointment.status]}`}
                  ></div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium text-gray-800">{appointment.clientName}</p>
                        <p className="text-sm text-gray-500">{appointment.service}</p>
                      </div>
                      <span className="bg-gray-100 text-gray-700 px-2 py-0.5 text-xs rounded-full">
                        {formatAppointmentTime(appointment)}
                      </span>
                    </div>
                    <div className="flex mt-2 space-x-2">
                      <button className="text-xs text-blue-600 hover:underline">Détails</button>
                      <button className="text-xs text-blue-600 hover:underline">Modifier</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <button className="w-full py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition-colors text-sm flex items-center justify-center">
          <i className="fas fa-plus mr-2"></i> Nouveau rendez-vous
        </button>
      </div>
    </motion.div>
  );
};

export default CalendarView;
