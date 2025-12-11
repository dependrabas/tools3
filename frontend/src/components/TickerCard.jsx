import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

export const TickerCard = ({ ticker, onClick }) => {
  const change = ticker.priceChangePercent24h || 0;
  const isPositive = change >= 0;

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-secondary p-4 rounded-lg cursor-pointer hover:shadow-lg transition-shadow"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          {ticker.image && <img src={ticker.image} alt={ticker.symbol} className="w-8 h-8" />}
          <div>
            <h3 className="font-semibold">{ticker.symbol}</h3>
            <p className="text-xs text-gray-500">{ticker.name}</p>
          </div>
        </div>
      </div>
      <div className="flex justify-between items-end">
        <div>
          <p className="text-lg font-bold">${ticker.currentPrice?.toFixed(2)}</p>
        </div>
        <div className={`flex items-center gap-1 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
          {isPositive ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
          <span className="text-sm font-semibold">{Math.abs(change).toFixed(2)}%</span>
        </div>
      </div>
    </div>
  );
};

export default TickerCard;
