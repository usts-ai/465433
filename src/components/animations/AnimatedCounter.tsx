import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ 
  value, 
  duration = 1.5, 
  prefix = '', 
  suffix = '' 
}) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const end = value;
    
    // Make sure the counter doesn't exceed the end value
    if (start === end) return;
    
    // Calculate the increment step based on value and duration
    const totalFrames = Math.round(duration * 60);
    const incrementValue = end / totalFrames;
    
    let timer = setInterval(() => {
      start += incrementValue;
      setCount(Math.floor(start));
      
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      }
    }, 16.7); // ~60fps
    
    return () => {
      clearInterval(timer);
    };
  }, [value, duration]);
  
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {prefix}{count.toLocaleString()}{suffix}
    </motion.span>
  );
};

export default AnimatedCounter;
