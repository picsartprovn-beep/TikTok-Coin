import React from 'react';
import { Transaction } from '../types';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import { formatCurrency } from '../constants';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  transaction: Transaction | null;
  loading: boolean;
  t: (key: string) => string;
  lang: string;
}

export const TransactionModal: React.FC<Props> = ({ isOpen, onClose, transaction, loading, t, lang }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl w-full max-w-md p-6 relative shadow-2xl">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-8 space-y-4">
            <Loader2 className="w-12 h-12 text-pink-500 animate-spin" />
            <p className="text-lg font-medium text-gray-800 dark:text-gray-300">{t('transaction_processing')}</p>
            <p className="text-sm text-gray-500 dark:text-gray-500">{t('transaction_ai_check')}</p>
          </div>
        ) : transaction ? (
          <div className="flex flex-col items-center space-y-4 animate-in fade-in zoom-in duration-300">
             {transaction.status === 'success' ? (
               <CheckCircle2 className="w-16 h-16 text-green-500" />
             ) : (
               <XCircle className="w-16 h-16 text-red-500" />
             )}
             
             <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
               {transaction.status === 'success' ? t('success') : t('failed')}
             </h2>

             <div className="w-full bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 space-y-2 border border-gray-200 dark:border-gray-700">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">{t('account')}:</span>
                  <span className="text-gray-900 dark:text-white font-medium">@{transaction.username}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">{t('coin')}:</span>
                  <span className="text-yellow-600 dark:text-yellow-400 font-bold">{transaction.amount}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">{t('total_money')}:</span>
                  <span className="text-gray-900 dark:text-white font-medium">{formatCurrency(transaction.price, lang)}</span>
                </div>
             </div>

             <button 
               onClick={onClose}
               className="w-full mt-4 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-semibold py-3 rounded-xl transition-colors"
             >
               {t('close')}
             </button>
          </div>
        ) : null}
      </div>
    </div>
  );
};