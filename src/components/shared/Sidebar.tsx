import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface SidebarProps {
  isMobile: boolean;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobile, setMobileMenuOpen }) => {
  const [activeItem, setActiveItem] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', icon: 'grid-2', label: 'Tableau de bord' },
    { id: 'calendar', icon: 'calendar-days', label: 'Calendrier' },
    { id: 'clients', icon: 'users', label: 'Clients' },
    { id: 'services', icon: 'briefcase', label: 'Services' },
    { id: 'stats', icon: 'chart-line', label: 'Statistiques' },
    { id: 'settings', icon: 'gear', label: 'Paramètres' },
  ];

  const handleItemClick = (id: string) => {
    setActiveItem(id);
    if (isMobile) {
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="h-full bg-gray-900 text-white flex flex-col">
      <div className="p-4 border-b border-gray-700">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center">
            <span className="text-white font-semibold text-xl">RV</span>
          </div>
          <div>
            <h2 className="font-bold text-lg">RendezVous</h2>
            <p className="text-xs text-gray-400">Gestion simplifiée</p>
          </div>
        </motion.div>
      </div>

      <nav className="flex-1 py-6 px-2">
        <ul className="space-y-1">
          {menuItems.map(item => (
            <motion.li 
              key={item.id}
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <button
                onClick={() => handleItemClick(item.id)}
                className={`flex items-center w-full px-4 py-3 rounded-lg transition-all duration-200 ${
                  activeItem === item.id 
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white' 
                    : 'text-gray-400 hover:bg-gray-800'
                }`}
              >
                <i className={`fas fa-${item.icon} w-5 h-5`}></i>
                <span className="ml-3 font-medium">{item.label}</span>
                {activeItem === item.id && (
                  <motion.div
                    layoutId="sidebar-active-indicator"
                    className="ml-auto w-1.5 h-6 rounded-full bg-white"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                )}
              </button>
            </motion.li>
          ))}
        </ul>
      </nav>

      <div className="p-4 mt-auto border-t border-gray-700">
        <div className="flex items-center gap-3">
          <img 
            src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80" 
            alt="Photo de profil" 
            className="w-9 h-9 rounded-full object-cover border-2 border-blue-500"
          />
          <div>
            <p className="font-medium text-sm">Marie Dupont</p>
            <p className="text-xs text-gray-400">Compte Premium</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
