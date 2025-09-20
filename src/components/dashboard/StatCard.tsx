import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from '../animations/AnimatedCounter';

interface StatCardProps {
  title: string;
  value: number;
  icon: string;
  color: string;
  change: number;
  suffix?: string;
  index?: number;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  color,
  change,
  suffix = '',
  index = 0
}) => {
  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: 'easeOut'
      }
    })
  };

  const iconVariants = {
    initial: { scale: 0.5, opacity: 0 },
    animate: {
      scale: 1,
      opacity: 1,
      transition: {
        delay: index * 0.1 + 0.2,
        type: 'spring',
        stiffness: 300,
        damping: 15
      }
    }
  };

  const isPositiveChange = change >= 0;

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition-shadow"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
          <div className="flex items-baseline">
            <h2 className="text-3xl font-bold text-gray-800">
              <AnimatedCounter value={value} suffix={suffix} />
            </h2>
          </div>
        </div>
        <motion.div
          variants={iconVariants}
          initial="initial"
          animate="animate"
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${color}15` }}
        >
          <i className={`fas fa-${icon} text-xl`} style={{ color }} />
        </motion.div>
      </div>

      <div className="mt-4 flex items-center">
        <span className={`text-sm font-medium ${isPositiveChange ? 'text-green-600' : 'text-red-600'}`}>
          <i className={`fas fa-arrow-${isPositiveChange ? 'up' : 'down'} mr-1`}></i>
          {Math.abs(change).toFixed(1)}%
        </span>
        <span className="text-xs text-gray-500 ml-2">vs mois dernier</span>
      </div>
    </motion.div>
  );
};

export default StatCard;
