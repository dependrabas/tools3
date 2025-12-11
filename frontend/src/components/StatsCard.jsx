import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export const StatsCard = ({ title, value, change, icon: Icon, color = 'blue' }) => {
  const isPositive = change >= 0;
  const colorClasses = {
    blue: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400',
    green: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400',
    purple: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400',
    orange: 'bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400'
  };

  return (
    <div className="bg-white dark:bg-secondary p-6 rounded-lg shadow-md hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-gray-600 dark:text-gray-400 font-semibold text-sm">{title}</h3>
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          {Icon && <Icon size={20} />}
        </div>
      </div>
      <p className="text-2xl font-bold mb-2">{value}</p>
      <div className={`flex items-center gap-1 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
        {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
        <span className="text-sm font-semibold">{Math.abs(change).toFixed(2)}%</span>
      </div>
    </div>
  );
};

export default StatsCard;
