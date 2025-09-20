import React from 'react';
import { motion } from 'framer-motion';
import { Client } from '../../data/mockData';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface ClientsListProps {
  clients: Client[];
  className?: string;
}

const ClientsList: React.FC<ClientsListProps> = ({ clients, className = '' }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 24
      }
    }
  };

  const formatLastVisit = (date: Date) => {
    return format(date, 'dd/MM/yyyy', { locale: fr });
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`bg-white rounded-xl shadow-md p-5 h-full ${className}`}
    >
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold text-gray-800">Clients récents</h2>
        <button className="text-sm text-blue-600 hover:underline flex items-center">
          Voir tous <i className="fas fa-arrow-right ml-1"></i>
        </button>
      </div>

      <div className="space-y-4">
        {clients.map((client) => (
          <motion.div
            key={client.id}
            variants={itemVariants}
            className="flex items-center p-3 border border-gray-100 rounded-lg hover:shadow-sm transition-shadow"
          >
            <div className="flex-shrink-0 mr-4">
              <img
                src={client.profileImage}
                alt={client.name}
                className="w-12 h-12 rounded-full object-cover border border-gray-200"
              />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap justify-between items-start">
                <div>
                  <h4 className="font-medium text-gray-800">{client.name}</h4>
                  <div className="flex flex-wrap gap-2 mt-1">
                    <span className="text-xs text-gray-500 flex items-center">
                      <i className="fas fa-envelope mr-1"></i> {client.email}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center">
                      <i className="fas fa-phone mr-1"></i> {client.phone}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="flex items-center bg-blue-100 px-2 py-1 rounded text-xs text-blue-700 mb-1">
                    <i className="fas fa-calendar-check mr-1"></i>
                    <span>{client.appointmentsCount} RDV</span>
                  </div>
                  <span className="text-xs text-gray-500">
                    Dernier RDV: {formatLastVisit(client.lastVisit)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-5 pt-3 border-t border-gray-100 flex justify-between">
        <button className="flex items-center text-sm text-blue-600 hover:underline">
          <i className="fas fa-user-plus mr-1"></i> Ajouter un client
        </button>
        <button className="flex items-center text-sm text-gray-600 hover:text-blue-600">
          <i className="fas fa-file-export mr-1"></i> Exporter
        </button>
      </div>
    </motion.div>
  );
};

export default ClientsList;
