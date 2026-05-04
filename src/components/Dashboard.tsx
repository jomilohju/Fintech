import { ArrowUpRight, ArrowDownLeft, RefreshCcw, History, Send, Download, Eye, EyeOff } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { GlassCard } from "./GlassCard";
import { PerformanceChart } from "./Chart";
import { cn } from "../lib/utils";

const RECENT_TRANSACTIONS = [
  { id: 1, name: "Apple Inc.", title: "Investment", amount: "-$3,420.00", date: "Today", positive: false, icon: "🍎" },
  { id: 2, name: "Stripe", title: "Income", amount: "+$1,240.50", date: "Today", positive: true, icon: "💳" },
  { id: 3, name: "Ethereum", title: "Crypto", amount: "+$450.00", date: "Yesterday", positive: true, icon: "⟠" },
  { id: 4, name: "Figma", title: "Subscription", amount: "-$45.00", date: "Yesterday", positive: false, icon: "🎨" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

export function Dashboard() {
  const navigate = useNavigate();
  const [showBalance, setShowBalance] = useState(true);

  return (
    <motion.div 
      className="flex flex-col gap-5 w-full"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >

      {/* Main Balance Card */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-6 flex flex-col justify-between relative mt-2">
          <div className="absolute right-0 top-0 w-32 h-32 bg-[#5AA5AA]/10 blur-[40px] rounded-full pointer-events-none" />
          
          <div className="flex justify-between items-start mb-6 w-full">
            <div className="relative z-10 w-full">
              <div className="flex items-center justify-between w-full">
                <p className="text-slate-500 font-bold text-[10px] tracking-[0.2em] uppercase mb-1.5">Total Balance</p>
                <button 
                  onClick={() => setShowBalance(!showBalance)}
                  className="w-8 h-8 rounded-full bg-white/60 flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-white transition-all shadow-sm outline-none"
                >
                  {showBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-800 flex items-baseline gap-1 mt-1">
                {showBalance ? (
                  <>
                    <span className="text-2xl text-slate-400 font-bold">$</span>124,563<span className="text-xl text-slate-400 font-bold">.00</span>
                  </>
                ) : (
                  <>
                    <span className="text-2xl text-slate-400 font-bold">$</span>•••••••
                  </>
                )}
              </h1>
            </div>
          </div>
          
          <div className="flex items-center gap-2 mb-7 relative z-10">
             <span className="text-[#5AA5AA] flex items-center gap-1 font-extrabold bg-[#5AA5AA]/10 px-3 py-1.5 rounded-full text-xs shrink-0">
                <ArrowUpRight className="w-3 h-3 stroke-[3px]" /> +14.5%
             </span>
             <span className="text-slate-500 text-[11px] font-bold">vs last month</span>
          </div>

          <div className="flex gap-3 relative z-10">
            <button 
              onClick={() => navigate("/transfer")} 
              className="flex-1 py-3.5 rounded-2xl bg-[#5AA5AA] text-white text-sm font-extrabold shadow-[0_8px_16px_rgba(90,165,170,0.3)] hover:shadow-[0_8px_20px_rgba(90,165,170,0.4)] transition-all flex items-center justify-center gap-2"
            >
              <ArrowUpRight className="w-4 h-4 stroke-[2.5px]" /> Send
            </button>
            <button className="flex-1 py-3.5 rounded-2xl bg-white/50 backdrop-blur-md border border-white/60 text-slate-700 text-sm font-extrabold hover:bg-white/80 transition-all flex items-center justify-center gap-2 shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
              <ArrowDownLeft className="w-4 h-4 stroke-[2.5px]" /> Request
            </button>
          </div>
        </GlassCard>
      </motion.div>

      {/* Action Grid */}
      <motion.div variants={itemVariants} className="flex justify-between items-start px-2 mt-1">
        {[
          { icon: ArrowUpRight, label: "Transfer", action: () => navigate("/transfer") },
          { icon: ArrowDownLeft, label: "Deposit", action: () => navigate("/deposit") },
          { icon: RefreshCcw, label: "Swap", action: () => navigate("/swap") },
          { icon: History, label: "History" }
        ].map((action) => (
           <div key={action.label} className="flex flex-col items-center gap-2">
             <button 
               onClick={action.action}
               className="w-[50px] h-[50px] rounded-[14px] bg-white/50 backdrop-blur-xl border border-white/60 flex items-center justify-center text-slate-700 shadow-[0_8px_20px_rgba(0,0,0,0.04)] hover:bg-white/80 transition-all hover:-translate-y-0.5 active:translate-y-0"
             >
               <action.icon className="w-5 h-5 stroke-[2px]" />
             </button>
             <span className="text-[10px] font-bold text-slate-600">{action.label}</span>
           </div>
        ))}
      </motion.div>

      {/* Chart Section */}
      <motion.div variants={itemVariants}>
        <GlassCard className="p-5 mt-1">
          <div className="flex items-center justify-between mb-4">
             <h2 className="text-lg font-extrabold text-slate-800 tracking-tight">Performance</h2>
             <div className="flex bg-white/50 border border-white/60 rounded-xl p-1 shadow-inner">
               {['1D', '1W', '1M', '1Y'].map((period, i) => (
                 <button 
                   key={period} 
                   className={cn(
                     "px-3 py-1.5 text-[11px] font-extrabold rounded-lg transition-colors",
                     i === 2 ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
                   )}
                 >
                   {period}
                 </button>
               ))}
             </div>
          </div>
          <PerformanceChart />
        </GlassCard>
      </motion.div>

      {/* Transactions */}
      <motion.div variants={itemVariants} className="flex flex-col gap-3 pb-2 mt-2">
         <div className="flex items-center justify-between px-2 mb-1">
            <h2 className="text-lg font-extrabold text-slate-800 tracking-tight">Transactions</h2>
            <button className="text-[13px] font-extrabold text-[#5AA5AA] hover:text-[#4a8a8e] transition-colors">See All</button>
         </div>
         
         <div className="flex flex-col gap-2">
           {RECENT_TRANSACTIONS.map((tx) => (
             <GlassCard key={tx.id} className="p-3 flex items-center justify-between !rounded-2xl transition-transform hover:scale-[1.02] cursor-pointer">
               <div className="flex items-center gap-3">
                 <div className="w-9 h-9 rounded-[12px] bg-white border border-slate-100 flex items-center justify-center text-base shadow-sm">
                   {tx.icon}
                 </div>
                 <div>
                   <p className="text-slate-800 font-extrabold text-sm mb-0.5 leading-tight">{tx.name}</p>
                   <p className="text-slate-500 text-[10px] font-bold tracking-wide">{tx.title} • {tx.date}</p>
                 </div>
               </div>
               <div className="text-right">
                 <p className={cn(
                   "font-extrabold text-sm mb-1",
                   tx.positive ? "text-[#5AA5AA]" : "text-slate-800"
                 )}>
                   {tx.amount}
                 </p>
               </div>
             </GlassCard>
           ))}
         </div>
      </motion.div>
    </motion.div>
  );
}
