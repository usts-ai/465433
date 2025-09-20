import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { notifications } from '../../data/mockData';

interface HeaderProps {
  toggleMobileMenu: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleMobileMenu }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  
  const unreadNotifications = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'appointment': return 'fas fa-calendar-check';
      case 'system': return 'fas fa-cog';
      case 'reminder': return 'fas fa-bell';
      default: return 'fas fa-info-circle';
    }
  };

  const notificationVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } }
  };

  const profileVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } }
  };

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center">
        <button 
          className="lg:hidden mr-4 text-gray-700 hover:text-blue-600 transition-colors"
          onClick={toggleMobileMenu}
        >
          <i className="fas fa-bars text-xl"></i>
        </button>
        
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <i className="fas fa-search text-gray-500"></i>
          </span>
          <input 
            type="text" 
            placeholder="Rechercher..." 
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <motion.button 
          className="relative p-2 text-gray-700 hover:text-blue-600 hover:bg-gray-100 rounded-full transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowNotifications(!showNotifications)}
        >
          <i className="fas fa-bell text-xl"></i>
          {unreadNotifications > 0 && (
            <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full">
              {unreadNotifications}
            </span>
          )}
        </motion.button>
        
        <button className="p-2 text-gray-700 hover:text-blue-600 hover:bg-gray-100 rounded-full transition-colors">
          <i className="fas fa-cog text-xl"></i>
        </button>
        
        <motion.div className="relative">
          <motion.button
            className="flex items-center space-x-2"
            onClick={() => setShowProfile(!showProfile)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <img 
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80" 
              alt="Photo de profil" 
              className="w-10 h-10 rounded-full object-cover border-2 border-blue-400" 
            />
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium text-gray-800">Marie Dupont</p>
              <p className="text-xs text-gray-500">Compte Premium</p>
            </div>
            <i className={`fas fa-chevron-down text-xs text-gray-500 transition-transform duration-200 ${showProfile ? 'transform rotate-180' : ''}`}></i>
          </motion.button>
          
          <AnimatePresence>
            {showProfile && (
              <motion.div
                className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
                variants={profileVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
              >
                <div className="p-3 border-b border-gray-200">
                  <p className="text-sm font-medium text-gray-800">Marie Dupont</p>
                  <p className="text-xs text-gray-500">marie.dupont@exemple.com</p>
                </div>
                <div className="py-1">
                  <a href="#profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    <i className="fas fa-user mr-2 w-5 text-center"></i>Mon profil
                  </a>
                  <a href="#account" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    <i className="fas fa-cog mr-2 w-5 text-center"></i>Paramètres
                  </a>
                  <a href="#billing" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                    <i className="fas fa-credit-card mr-2 w-5 text-center"></i>Facturation
                  </a>
                  <hr className="my-1" />
                  <a href="#logout" className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100">
                    <i className="fas fa-sign-out-alt mr-2 w-5 text-center"></i>Déconnexion
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
        
        <AnimatePresence>
          {showNotifications && (
            <motion.div
              className="absolute right-4 top-16 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
              variants={notificationVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <div className="flex justify-between items-center p-3 border-b border-gray-200">
                <h3 className="font-medium">Notifications</h3>
                <button className="text-xs text-blue-600 hover:underline">Tout marquer comme lu</button>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="p-4 text-sm text-gray-500">Aucune notification</p>
                ) : (
                  <div>
                    {notifications.map(notification => (
                      <div 
                        key={notification.id}
                        className={`p-3 border-b border-gray-100 hover:bg-gray-50 ${
                          !notification.read ? 'bg-blue-50' : ''
                        }`}
                      >
                        <div className="flex">
                          <div className="mr-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              notification.type === 'appointment' ? 'bg-green-100 text-green-600' :
                              notification.type === 'system' ? 'bg-purple-100 text-purple-600' : 'bg-yellow-100 text-yellow-600'
                            }`}>
                              <i className={getNotificationIcon(notification.type)}></i>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm text-gray-800">{notification.message}</p>
                            <p className="text-xs text-gray-500 mt-1">Il y a {notification.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="p-3 text-center border-t border-gray-200">
                <button className="text-sm text-blue-600 hover:underline">Voir toutes les notifications</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Header;
