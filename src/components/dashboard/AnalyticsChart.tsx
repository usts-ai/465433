import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { weeklyChartData, monthlyChartData, ChartData } from '../../data/mockData';

interface AnalyticsChartProps {
  className?: string;
}

const AnalyticsChart: React.FC<AnalyticsChartProps> = ({ className = '' }) => {
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');
  const [timeRange, setTimeRange] = useState<'week' | 'month'>('week');
  const [dataKey, setDataKey] = useState<'appointments' | 'revenue'>('appointments');

  // Select data based on timeRange
  const chartData = timeRange === 'week' ? weeklyChartData : monthlyChartData;

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3,
        duration: 0.5,
        ease: "easeOut" as const
      }
    }
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 shadow-md rounded-md">
          <p className="font-medium text-gray-800">{label}</p>
          {dataKey === 'appointments' ? (
            <p className="text-blue-600">
              <span className="font-medium">{payload[0].value}</span> rendez-vous
            </p>
          ) : (
            <p className="text-green-600">
              <span className="font-medium">{payload[0].value} €</span>
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className={`bg-white rounded-xl shadow-md p-5 ${className}`}
    >
      <div className="flex flex-wrap justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Analyse de performance</h2>
        <div className="flex space-x-2 mt-2 sm:mt-0">
          <div className="flex bg-gray-100 rounded-lg overflow-hidden">
            <button
              onClick={() => setTimeRange('week')}
              className={`py-1 px-3 text-sm font-medium ${
                timeRange === 'week' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-700 hover:bg-gray-200'
              }`}
            >
              Semaine
            </button>
            <button
              onClick={() => setTimeRange('month')}
              className={`py-1 px-3 text-sm font-medium ${
                timeRange === 'month' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-700 hover:bg-gray-200'
              }`}
            >
              Mois
            </button>
          </div>
          
          <div className="flex bg-gray-100 rounded-lg overflow-hidden">
            <button
              onClick={() => setDataKey('appointments')}
              className={`py-1 px-3 text-sm font-medium ${
                dataKey === 'appointments' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-700 hover:bg-gray-200'
              }`}
            >
              RDV
            </button>
            <button
              onClick={() => setDataKey('revenue')}
              className={`py-1 px-3 text-sm font-medium ${
                dataKey === 'revenue' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-700 hover:bg-gray-200'
              }`}
            >
              Revenus
            </button>
          </div>
          
          <div className="flex bg-gray-100 rounded-lg overflow-hidden">
            <button
              onClick={() => setChartType('line')}
              className={`py-1 px-3 text-sm font-medium ${
                chartType === 'line' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-700 hover:bg-gray-200'
              }`}
            >
              <i className="fas fa-chart-line"></i>
            </button>
            <button
              onClick={() => setChartType('bar')}
              className={`py-1 px-3 text-sm font-medium ${
                chartType === 'bar' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-700 hover:bg-gray-200'
              }`}
            >
              <i className="fas fa-chart-bar"></i>
            </button>
          </div>
        </div>
      </div>
      
      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'line' ? (
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={{ stroke: '#E0E0E0' }}
              />
              <YAxis 
                tick={{ fontSize: 12 }} 
                tickLine={false}
                axisLine={{ stroke: '#E0E0E0' }}
                width={30}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey={dataKey}
                stroke={dataKey === 'appointments' ? "#007BFF" : "#2E7D32"}
                strokeWidth={2}
                dot={{ r: 3, strokeWidth: 1, stroke: dataKey === 'appointments' ? "#007BFF" : "#2E7D32", fill: "#fff" }}
                activeDot={{ r: 6 }}
                animationDuration={1500}
              />
            </LineChart>
          ) : (
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={{ stroke: '#E0E0E0' }}
              />
              <YAxis 
                tick={{ fontSize: 12 }} 
                tickLine={false}
                axisLine={{ stroke: '#E0E0E0' }}
                width={30}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey={dataKey} 
                fill={dataKey === 'appointments' ? "#007BFF" : "#2E7D32"}
                radius={[4, 4, 0, 0]}
                animationDuration={1500}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex justify-between border-t border-gray-100 pt-3">
        <div>
          <p className="text-sm text-gray-500">Total {dataKey === 'appointments' ? 'rendez-vous' : 'revenus'}</p>
          <p className="text-lg font-semibold text-gray-800">
            {dataKey === 'appointments' 
              ? `${chartData.reduce((acc, curr) => acc + curr.appointments, 0)} RDV` 
              : `${chartData.reduce((acc, curr) => acc + curr.revenue, 0)} €`}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Moyenne {timeRange === 'week' ? 'journalière' : 'hebdomadaire'}</p>
          <p className="text-lg font-semibold text-gray-800">
            {dataKey === 'appointments' 
              ? `${Math.round(chartData.reduce((acc, curr) => acc + curr.appointments, 0) / (timeRange === 'week' ? 7 : 30))} RDV`
              : `${Math.round(chartData.reduce((acc, curr) => acc + curr.revenue, 0) / (timeRange === 'week' ? 7 : 30))} €`}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default AnalyticsChart;
