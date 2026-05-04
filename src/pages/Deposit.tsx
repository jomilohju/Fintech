import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { ArrowLeft, Building2, Plus, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function Deposit() {
  const navigate = useNavigate();

  const linkedBanks = [
    { id: 1, name: "Chase Checking", ending: "4092", icon: "🏛️" },
    { id: 2, name: "Wells Fargo Savings", ending: "8821", icon: "🏛️" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-5 w-full relative"
    >
      <div className="flex items-center gap-4 mt-2 px-2">
        <button 
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full bg-white/60 backdrop-blur-md border border-white/80 flex items-center justify-center text-slate-700 shadow-sm hover:bg-white transition-colors outline-none focus:ring-2 focus:ring-[#5AA5AA]/50"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Deposit</h1>
      </div>

      <div className="px-5 mt-2 flex flex-col gap-3 text-center items-center justify-center">
        <div className="w-14 h-14 rounded-full bg-[#5AA5AA]/10 flex items-center justify-center text-[#5AA5AA]">
          <Building2 className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-extrabold text-slate-800">Add Funds</h2>
        
        <input 
          type="text" 
          placeholder="$0.00" 
          className="bg-white/50 border border-white/80 rounded-2xl w-full py-3 px-6 text-center text-2xl font-extrabold text-slate-800 shadow-inner outline-none focus:ring-2 focus:ring-[#5AA5AA]/50 transition-all mt-2"
        />
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-2">Linked Accounts</h3>
        {linkedBanks.map((bank) => (
          <GlassCard key={bank.id} className="p-3 flex items-center justify-between cursor-pointer hover:bg-white/80 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-lg shadow-sm">
                {bank.icon}
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-slate-800 text-sm">{bank.name}</span>
                <span className="text-[10px] font-bold text-slate-500">**** {bank.ending}</span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </GlassCard>
        ))}

        <button className="flex items-center justify-center gap-2 py-2.5 mt-2 rounded-2xl bg-white/40 border border-dashed border-slate-400 text-slate-600 font-extrabold text-sm hover:bg-white/60 hover:text-slate-800 transition-colors">
          <Plus className="w-5 h-5" /> Add Bank
        </button>
      </div>

      <div className="mt-auto pt-6">
        <button 
          onClick={() => navigate('/')}
          className="w-full py-2.5 rounded-2xl bg-[#5AA5AA] text-white text-sm font-extrabold shadow-[0_8px_16px_rgba(90,165,170,0.3)] hover:shadow-[0_8px_20px_rgba(90,165,170,0.4)] transition-all hover:-translate-y-0.5 active:translate-y-0"
        >
          Confirm Deposit
        </button>
      </div>

    </motion.div>
  );
}
