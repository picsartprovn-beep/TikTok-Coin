import React, { useState, useEffect } from 'react';
import { CoinPackage, Transaction, PaymentMethod } from './types';
import { COIN_PACKAGES, PAYMENT_METHODS, EXCHANGE_RATE, TRANSLATIONS, formatCurrency } from './constants';
import { CoinPackageCard } from './components/CoinPackageCard';
import { TransactionModal } from './components/TransactionModal';
import { 
  Zap, 
  CreditCard, 
  Sparkles,
  Loader2,
  CheckCircle2,
  Calculator,
  Wallet,
  Smartphone,
  Landmark,
  QrCode,
  Globe,
  Sun,
  Moon,
  ChevronDown,
  Coins,
  User
} from 'lucide-react';

const App: React.FC = () => {
  // State
  const [username, setUsername] = useState<string>('');
  const [selectedPackage, setSelectedPackage] = useState<CoinPackage | null>(null);
  const [customCoins, setCustomCoins] = useState<string>('');
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentTransaction, setCurrentTransaction] = useState<Transaction | null>(null);
  
  // Verification State
  const [verificationStatus, setVerificationStatus] = useState<'idle' | 'verifying' | 'verified'>('idle');
  
  // Settings State
  const [lang, setLang] = useState<'vi' | 'en' | 'zh'>('vi');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  // Computed Values
  const currentPrice = selectedPackage 
    ? selectedPackage.price 
    : (parseInt(customCoins || '0') * EXCHANGE_RATE);

  const currentCoins = selectedPackage
    ? selectedPackage.coins
    : parseInt(customCoins || '0');

  // Translation Helper
  const t = (key: string) => {
    return (TRANSLATIONS[lang] as any)[key] || key;
  };

  // Theme Handler
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Reset verification when username changes
  useEffect(() => {
    if (verificationStatus !== 'idle') {
      setVerificationStatus('idle');
    }
  }, [username]);

  const handleVerifyUser = () => {
    if (!username) return;
    setVerificationStatus('verifying');
    setTimeout(() => {
      setVerificationStatus('verified');
    }, 1500);
  };

  const handleCustomCoinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    setCustomCoins(val);
    if (val) setSelectedPackage(null);
  };

  const handlePackageSelect = (pkg: CoinPackage) => {
    setSelectedPackage(pkg);
    setCustomCoins('');
  };

  const handleTopUp = async () => {
    if (!username || (!selectedPackage && !customCoins) || !selectedMethod) return;

    setIsProcessing(true);
    setModalOpen(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const newTransaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      username,
      packageId: selectedPackage?.id,
      amount: currentCoins,
      price: currentPrice,
      paymentMethod: selectedMethod,
      status: 'success', // Always success for demo
      timestamp: Date.now()
    };

    setTransactions(prev => [newTransaction, ...prev]);
    setCurrentTransaction(newTransaction);
    setIsProcessing(false);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const renderPaymentIcon = (methodId: string, className: string) => {
    switch(methodId) {
      case 'momo': return <Smartphone className={`${className} text-pink-600`} />; // MoMo Pink
      case 'zalopay': return <QrCode className={`${className} text-blue-500`} />; // Zalo Blue
      case 'banking': return <Landmark className={`${className} text-green-600`} />; // Bank Green
      case 'visa': return <CreditCard className={`${className} text-indigo-600`} />; // Visa Indigo
      default: return <Wallet className={`${className} text-gray-500`} />;
    }
  };

  // Render Helpers
  const renderHome = () => (
    <div className="space-y-8 animate-in slide-in-from-bottom-5 duration-500">
      {/* User Input Section */}
      <div className="bg-white dark:bg-gray-800/50 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 backdrop-blur-sm shadow-sm">
        
        <div className="w-full">
            <div className="mb-4">
                <label className="block text-xl font-bold text-gray-900 dark:text-white">{t('enter_id')}</label>
            </div>
            
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500 font-bold">@</span>
              </div>
              <input
                type="text"
                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-xl py-3 pl-8 pr-28 focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none transition-all placeholder-gray-400 dark:placeholder-gray-600"
                placeholder={t('enter_id_placeholder')}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <div className="absolute inset-y-0 right-2 flex items-center">
                 {verificationStatus === 'idle' && username && (
                   <button
                     onClick={handleVerifyUser}
                     className="bg-pink-600 hover:bg-pink-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors"
                   >
                     {t('verify')}
                   </button>
                 )}
                 {verificationStatus === 'verifying' && (
                     <div className="flex items-center gap-2 px-3 text-pink-500">
                       <Loader2 size={18} className="animate-spin" />
                       <span className="text-xs font-medium hidden sm:inline">{t('verifying')}</span>
                     </div>
                 )}
                 {verificationStatus === 'verified' && (
                     <div className="flex items-center gap-1 px-3 text-green-500">
                       <CheckCircle2 size={18} />
                       <span className="text-xs font-bold">{t('verified')}</span>
                     </div>
                 )}
              </div>
            </div>

            {/* Avatar Display - Only appears when verified, below input */}
            {verificationStatus === 'verified' && (
                <div className="mt-6 flex flex-col items-center animate-in fade-in slide-in-from-top-4 duration-500">
                    <div className="relative w-24 h-24 rounded-full border-4 border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.4)] flex-shrink-0 flex items-center justify-center overflow-hidden bg-gray-100 dark:bg-gray-800">
                        <img 
                            src={`https://unavatar.io/tiktok/${encodeURIComponent(username)}?fallback=https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(username)}`}
                            alt="Avatar" 
                            className="w-full h-full object-cover" 
                        />
                    </div>
                    <p className="mt-2 text-lg font-bold text-gray-900 dark:text-white">@{username}</p>
                </div>
            )}
        </div>
      </div>

      {/* Packages Grid */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Zap className="text-yellow-500 dark:text-yellow-400" /> {t('select_package')}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          {COIN_PACKAGES.map(pkg => (
            <CoinPackageCard
              key={pkg.id}
              pkg={pkg}
              selected={selectedPackage?.id === pkg.id}
              onSelect={handlePackageSelect}
              coinLabel={t('coin')}
              lang={lang}
            />
          ))}
        </div>

        {/* Custom Coins Input */}
        <div className={`p-4 rounded-xl border transition-all duration-300 ${
            customCoins 
            ? 'bg-white dark:bg-gray-800 border-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.2)]' 
            : 'bg-gray-50 dark:bg-gray-800/30 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
        }`}>
            <div className="flex items-center gap-3">
                <div className="bg-gray-200 dark:bg-gray-700/50 p-2 rounded-lg">
                    <Calculator size={20} className="text-cyan-600 dark:text-cyan-400" />
                </div>
                <div className="flex-1">
                    <label className="text-xs text-gray-500 dark:text-gray-400 block mb-1">{t('custom_amount')}</label>
                    <div className="flex items-center gap-2">
                        <input 
                            type="text" 
                            inputMode="numeric"
                            value={customCoins}
                            onChange={handleCustomCoinChange}
                            placeholder="VD: 50, 100..."
                            className="bg-transparent border-none focus:ring-0 text-gray-900 dark:text-white font-bold placeholder-gray-400 dark:placeholder-gray-600 p-0 w-full text-lg"
                        />
                        <span className="text-yellow-600 dark:text-yellow-400 font-bold">{t('coin')}</span>
                    </div>
                </div>
                {customCoins && (
                    <div className="text-right">
                        <p className="text-xs text-gray-500 dark:text-gray-400">{t('total_payment')}</p>
                        <p className="text-lg font-bold text-gray-900 dark:text-white">
                            {formatCurrency(parseInt(customCoins) * EXCHANGE_RATE, lang)}
                        </p>
                    </div>
                )}
            </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Wallet className="text-green-600 dark:text-green-400" /> {t('payment_method')}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PAYMENT_METHODS.map(method => (
                <div 
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                        selectedMethod === method.id 
                        ? 'bg-gray-100 dark:bg-gray-800 border-green-500 bg-gradient-to-r from-gray-100 to-white dark:from-gray-800 dark:to-gray-800/80 shadow-sm' 
                        : 'bg-white dark:bg-gray-800/30 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                >
                    <div className={`p-3 rounded-full ${selectedMethod === method.id ? 'bg-white dark:bg-gray-700 shadow-md ring-1 ring-gray-200 dark:ring-gray-600' : 'bg-gray-100 dark:bg-gray-700'}`}>
                        {renderPaymentIcon(method.id, "w-6 h-6")}
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-white">{t(method.name)}</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{t(method.description || '')}</p>
                    </div>
                    {selectedMethod === method.id && (
                        <div className="ml-auto text-green-500">
                            <CheckCircle2 size={20} className="fill-current" />
                        </div>
                    )}
                </div>
            ))}
        </div>
      </div>

      {/* Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 dark:bg-gray-900/90 border-t border-gray-200 dark:border-gray-800 backdrop-blur md:static md:bg-transparent md:border-0 md:p-0 z-40">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            <div className="hidden md:block">
                <p className="text-sm text-gray-500 dark:text-gray-400">{t('total_payment')}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {formatCurrency(currentPrice, lang)}
                </p>
            </div>
            <button
              onClick={handleTopUp}
              disabled={!username || (!selectedPackage && !customCoins) || !selectedMethod || isProcessing}
              className={`flex-1 md:flex-none md:w-64 py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all ${
                !username || (!selectedPackage && !customCoins) || !selectedMethod
                  ? 'bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-pink-600 to-red-600 text-white hover:from-pink-500 hover:to-red-500 hover:shadow-pink-500/25'
              }`}
            >
              <CreditCard size={20} />
              {isProcessing ? t('processing') : `${t('pay_now')} ${currentPrice > 0 ? formatCurrency(currentPrice, lang) : ''}`}
            </button>
        </div>
      </div>
      {/* Spacer for fixed bottom bar on mobile */}
      <div className="h-24 md:h-0"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-slate-900 dark:to-black text-gray-900 dark:text-white font-sans selection:bg-pink-500 selection:text-white transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
             <Coins className="w-12 h-12 text-yellow-500" />
             <h1 className="text-4xl font-bold tracking-tight text-yellow-500">TikTok Coin</h1>
          </div>
          
          <div className="flex items-center gap-3">
             {/* Language Switcher with Theme Toggle inside */}
             <div className="relative">
                <button 
                   onClick={() => setShowLangDropdown(!showLangDropdown)}
                   className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-sm font-bold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700"
                >
                   <Globe size={18} />
                   <span className="uppercase">{lang}</span>
                   <ChevronDown size={16} />
                </button>
                
                {showLangDropdown && (
                    <>
                    <div className="fixed inset-0 z-10" onClick={() => setShowLangDropdown(false)}></div>
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 z-20 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        {/* Language Options */}
                        {[
                            { code: 'vi', label: 'Tiếng Việt', flag: '🇻🇳' },
                            { code: 'en', label: 'English', flag: '🇬🇧' },
                            { code: 'zh', label: '中文', flag: '🇨🇳' },
                        ].map((l) => (
                            <button
                                key={l.code}
                                onClick={() => {
                                    setLang(l.code as any);
                                    setShowLangDropdown(false);
                                }}
                                className={`w-full text-left px-4 py-3 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-3 transition-colors ${lang === l.code ? 'text-pink-600 font-bold bg-pink-50 dark:bg-pink-900/20' : 'text-gray-700 dark:text-gray-300'}`}
                            >
                                <span className="text-base">{l.flag}</span>
                                {l.label}
                            </button>
                        ))}
                        
                        {/* Divider */}
                        <div className="h-px bg-gray-200 dark:bg-gray-700"></div>

                        {/* Theme Toggle - Switch Style */}
                        <div className="p-3 bg-gray-50 dark:bg-gray-900/50">
                             <div className="flex items-center justify-between px-1">
                                <div className="flex items-center gap-2 text-xs font-semibold text-gray-600 dark:text-gray-400">
                                  {theme === 'dark' ? <Moon size={14} className="text-yellow-400" /> : <Sun size={14} className="text-orange-500" />}
                                  <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
                                </div>
                                <button
                                    onClick={toggleTheme}
                                    className={`relative w-10 h-5 rounded-full transition-colors duration-200 ease-in-out focus:outline-none ${theme === 'dark' ? 'bg-pink-600' : 'bg-gray-300'}`}
                                >
                                    <span 
                                        className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform duration-200 ease-in-out ${theme === 'dark' ? 'translate-x-5' : 'translate-x-0'}`} 
                                    />
                                </button>
                             </div>
                        </div>
                    </div>
                    </>
                )}
             </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 pb-32 md:pb-8">
        {/* Banner */}
         <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg relative overflow-hidden group">
             <div className="relative z-10 flex flex-col items-center text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-2">{t('slogan_title')}</h2>
                <p className="opacity-90 mb-4">{t('slogan_desc')}</p>
                <div className="flex items-center gap-2 text-xs font-semibold bg-white/20 w-fit px-3 py-1 rounded-full backdrop-blur">
                    <Sparkles size={12} className="text-yellow-300" />
                    {t('special_offer')}
                </div>
             </div>
             <div className="absolute right-0 top-0 h-full w-1/3 bg-white/5 skew-x-12 transform translate-x-12 group-hover:translate-x-6 transition-transform"></div>
             <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-pink-400 rounded-full mix-blend-overlay filter blur-3xl opacity-50"></div>
         </div>

        {renderHome()}
      </main>

      {/* Modals */}
      <TransactionModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        transaction={currentTransaction}
        loading={isProcessing}
        t={t}
        lang={lang}
      />
    </div>
  );
};

export default App;