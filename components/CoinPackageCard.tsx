import React from 'react';
import { CoinPackage } from '../types';
import { Coins, Sparkles } from 'lucide-react';
import { formatCurrency } from '../constants';

interface Props {
  pkg: CoinPackage;
  selected: boolean;
  onSelect: (pkg: CoinPackage) => void;
  coinLabel: string;
  lang: string;
}

export const CoinPackageCard: React.FC<Props> = ({ pkg, selected, onSelect, coinLabel, lang }) => {
  return (
    <div
      onClick={() => onSelect(pkg)}
      className={`relative cursor-pointer rounded-xl p-4 border transition-all duration-300 transform hover:scale-105 shadow-sm ${
        selected
          ? 'bg-white dark:bg-gray-800 border-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.3)]'
          : 'bg-white dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-500'
      }`}
    >
      {pkg.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg z-10">
          <Sparkles size={12} />
          HOT
        </div>
      )}
      
      <div className="flex flex-col items-center justify-center gap-3">
        <div className={`p-3 rounded-full ${selected ? 'bg-yellow-500/20' : 'bg-yellow-100 dark:bg-yellow-500/5'}`}>
          <Coins className={`w-8 h-8 ${selected ? 'text-yellow-500' : 'text-yellow-600 dark:text-yellow-500'}`} />
        </div>
        
        <div className="text-center">
          <h3 className={`text-xl font-bold ${selected ? 'text-gray-900 dark:text-white' : 'text-gray-800 dark:text-gray-100'}`}>{pkg.coins} {coinLabel}</h3>
          {pkg.bonus && <p className="text-xs text-green-600 dark:text-green-400 font-medium">{pkg.bonus} {coinLabel}</p>}
        </div>

        <div className="w-full h-px bg-gray-200 dark:bg-gray-700 my-1"></div>

        <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">
          {formatCurrency(pkg.price, lang)}
        </p>
      </div>
    </div>
  );
};