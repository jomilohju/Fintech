import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { ArrowDownUp, X, Search } from "lucide-react";
import { cn } from "../lib/utils";

const CURRENCIES = [
  { id: 'USD', name: 'US Dollar', type: 'fiat', icon: '🇺🇸', color: 'bg-emerald-100 text-emerald-600' },
  { id: 'EUR', name: 'Euro', type: 'fiat', icon: '🇪🇺', color: 'bg-blue-100 text-blue-600' },
  { id: 'GBP', name: 'British Pound', type: 'fiat', icon: '🇬🇧', color: 'bg-indigo-100 text-indigo-600' },
  { id: 'JPY', name: 'Japanese Yen', type: 'fiat', icon: '🇯🇵', color: 'bg-rose-100 text-rose-600' },
  { id: 'BTC', name: 'Bitcoin', type: 'crypto', icon: '₿', color: 'bg-orange-100 text-orange-600' },
  { id: 'ETH', name: 'Ethereum', type: 'crypto', icon: 'Ξ', color: 'bg-indigo-100 text-indigo-600' },
  { id: 'SOL', name: 'Solana', type: 'crypto', icon: '◎', color: 'bg-purple-100 text-purple-600' },
  { id: 'USDT', name: 'Tether', type: 'crypto', icon: '₮', color: 'bg-teal-100 text-teal-600' },
  { id: 'BNB', name: 'Binance Coin', type: 'crypto', icon: '🟡', color: 'bg-yellow-100 text-yellow-600' },
  { id: 'XRP', name: 'Ripple', type: 'crypto', icon: '✕', color: 'bg-slate-200 text-slate-800' },
  { id: 'ADA', name: 'Cardano', type: 'crypto', icon: '₳', color: 'bg-blue-100 text-blue-600' },
  { id: 'DOGE', name: 'Dogecoin', type: 'crypto', icon: 'Ð', color: 'bg-amber-100 text-amber-600' },
  { id: 'AVAX', name: 'Avalanche', type: 'crypto', icon: '🔺', color: 'bg-red-100 text-red-600' },
  { id: 'DOT', name: 'Polkadot', type: 'crypto', icon: '🔴', color: 'bg-pink-100 text-pink-600' },
  { id: 'MATIC', name: 'Polygon', type: 'crypto', icon: '🟣', color: 'bg-fuchsia-100 text-fuchsia-600' },
  { id: 'LINK', name: 'Chainlink', type: 'crypto', icon: '🔗', color: 'bg-blue-100 text-blue-600' },
  { id: 'UNI', name: 'Uniswap', type: 'crypto', icon: '🦄', color: 'bg-pink-100 text-pink-600' },
  { id: 'LTC', name: 'Litecoin', type: 'crypto', icon: 'Ł', color: 'bg-slate-200 text-slate-600' },
];

export function Swap() {
  const navigate = useNavigate();
  const [fromCurrency, setFromCurrency] = useState(CURRENCIES[0]);
  const [toCurrency, setToCurrency] = useState(CURRENCIES[5]);
  const [pickerType, setPickerType] = useState<null | 'from' | 'to'>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCurrencies = CURRENCIES.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSwapValues = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const selectCurrency = (c: typeof CURRENCIES[0]) => {
    if (pickerType === 'from') setFromCurrency(c);
    if (pickerType === 'to') setToCurrency(c);
    setPickerType(null);
    setSearchQuery('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col w-full relative"
    >
      <div className="flex flex-col relative mt-4 px-2 min-h-[250px]">
        <div className="bg-slate-100/50 rounded-2xl p-4 flex justify-between border border-white focus-within:ring-2 focus-within:ring-[#5AA5AA]/30 transition-shadow h-[90px] items-center">
          <div className="flex flex-col flex-1 h-full justify-center">
             <span className="text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">You Pay</span>
             <input type="text" placeholder="0.00" defaultValue="1,200" className="bg-transparent text-2xl font-extrabold text-slate-800 outline-none w-full" />
             <span className="text-[10px] font-bold text-slate-400 mt-0.5">Balance: $124,563.00</span>
          </div>
          <button 
            onClick={() => setPickerType('from')}
            className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all self-center"
          >
             <div className={cn("w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold", fromCurrency.color)}>
               {fromCurrency.icon}
             </div>
             <span className="font-bold text-slate-800 text-sm">{fromCurrency.id}</span>
          </button>
        </div>

        <div 
          onClick={handleSwapValues}
          className="absolute left-1/2 top-[calc(50%-23px)] -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border-[3px] border-slate-50 shadow-md flex items-center justify-center z-10 cursor-pointer hover:rotate-180 transition-transform duration-500 hover:scale-105 active:scale-95"
        >
           <ArrowDownUp className="w-4 h-4 text-[#5AA5AA]" />
        </div>

        <div className="bg-slate-100/50 rounded-2xl p-4 flex justify-between border border-white mt-1.5 focus-within:ring-2 focus-within:ring-[#5AA5AA]/30 transition-shadow h-[90px] items-center">
          <div className="flex flex-col flex-1 h-full justify-center">
             <span className="text-[10px] font-bold text-slate-500 mb-1 uppercase tracking-wider">You Receive</span>
             <input type="text" placeholder="0.00" defaultValue="0.384" className="bg-transparent text-2xl font-extrabold text-slate-800 outline-none w-full" />
             <span className="text-[10px] font-bold text-slate-400 mt-0.5">~ $1,198.50</span>
          </div>
          <button 
            onClick={() => setPickerType('to')}
            className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all self-center"
          >
             <div className={cn("w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold", toCurrency.color)}>
               {toCurrency.icon}
             </div>
             <span className="font-bold text-slate-800 text-sm">{toCurrency.id}</span>
          </button>
        </div>

        <button 
          onClick={() => navigate('/')}
          className="w-full mt-4 py-2.5 rounded-2xl bg-[#5AA5AA] text-white text-sm font-extrabold shadow-[0_8px_16px_rgba(90,165,170,0.3)] hover:shadow-[0_8px_20px_rgba(90,165,170,0.4)] transition-all hover:-translate-y-0.5 active:translate-y-0"
        >
          Review Swap
        </button>
      </div>

      {/* Currency Picker Modal */}
      <AnimatePresence>
        {pickerType && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPickerType(null)}
              className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ opacity: 0, y: "100%" }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: "100%" }}
              className="fixed inset-x-0 bottom-0 top-[10vh] bg-slate-50/90 backdrop-blur-xl rounded-t-[32px] z-50 flex flex-col border-t border-white/50 shadow-2xl"
            >
              <div className="p-6 pb-4 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Select Token</h2>
                  <button 
                    onClick={() => setPickerType(null)}
                    className="w-8 h-8 rounded-full bg-slate-200/50 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search by name or symbol" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white/60 border border-white/80 rounded-2xl py-3 pl-10 pr-4 text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-[#5AA5AA]/40 shadow-sm"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-4 pb-12 w-full">
                <div className="flex flex-col gap-2">
                  {filteredCurrencies.map((c) => (
                    <button 
                      key={c.id}
                      onClick={() => selectCurrency(c)}
                      className="flex items-center gap-3 w-full p-2.5 rounded-2xl hover:bg-white/60 transition-colors border border-transparent hover:border-white/40 shadow-sm hover:shadow-md"
                    >
                      <div className={cn("w-9 h-9 rounded-full flex items-center justify-center text-base font-bold shadow-inner", c.color)}>
                        {c.icon}
                      </div>
                      <div className="flex flex-col items-start flex-1">
                        <span className="font-extrabold text-slate-800 text-sm">{c.name}</span>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{c.type}</span>
                      </div>
                      <span className="font-extrabold text-slate-600 text-xs tracking-wide">{c.id}</span>
                    </button>
                  ))}
                  {filteredCurrencies.length === 0 && (
                    <p className="text-center text-slate-500 font-bold py-8">No currencies found.</p>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
