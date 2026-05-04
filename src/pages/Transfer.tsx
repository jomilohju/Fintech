import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { ArrowLeft, Search, UserCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { cn } from "../lib/utils";

const RECENT_CONTACTS = [
  { id: 1, name: "Sarah Connor", handle: "@sarahc", avatar: "👩🏻‍🦰" },
  { id: 2, name: "John Smith", handle: "@johnny", avatar: "👨🏽‍🦱" },
  { id: 3, name: "Emma Watson", handle: "@emmaw", avatar: "👩🏼" },
  { id: 4, name: "David Chen", handle: "@davidc", avatar: "👨🏻" },
];

export function Transfer() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState("0");

  const handleNumpad = (num: string) => {
    if (amount === "0" && num !== ".") {
      setAmount(num);
    } else {
      if (num === "." && amount.includes(".")) return;
      setAmount((prev) => prev + num);
    }
  };

  const handleBackspace = () => {
    setAmount((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"));
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-4 w-full relative"
    >
      <div className="flex items-center gap-4 mt-2 px-2">
        <button 
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-full bg-white/60 backdrop-blur-md border border-white/80 flex items-center justify-center text-slate-700 shadow-sm hover:bg-white transition-colors outline-none focus:ring-2 focus:ring-[#5AA5AA]/50"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Transfer</h1>
      </div>

      <div className="px-2 mt-4 flex flex-col gap-4">
        {/* Recipient Search */}
        <div className="flex bg-white/60 backdrop-blur-md border border-white/80 rounded-2xl px-4 py-3 items-center w-full shadow-inner focus-within:bg-white focus-within:ring-2 focus-within:ring-[#5AA5AA]/30 transition-all">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input 
            type="text" 
            placeholder="Name, @handle, or phone..." 
            className="bg-transparent border-none outline-none text-sm text-slate-800 placeholder-slate-400 w-full font-bold"
          />
        </div>

        {/* Recent Contacts */}
        <div className="flex flex-col gap-2 mt-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-1">Recent Contacts</span>
          <div className="flex items-center gap-4 overflow-x-auto pb-4 pt-2 -mx-1 snap-x scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <button className="flex flex-col items-center gap-2 flex-shrink-0 snap-start ml-1">
              <div className="w-[52px] h-[52px] rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 hover:border-[#5AA5AA] hover:text-[#5AA5AA] transition-colors">
                <UserCircle2 className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold text-slate-500">New</span>
            </button>
            {RECENT_CONTACTS.map((contact) => (
              <button key={contact.id} className="flex flex-col items-center gap-2 flex-shrink-0 snap-start group">
                <div className="w-[52px] h-[52px] rounded-full bg-white border border-white shadow-sm flex items-center justify-center text-2xl group-hover:scale-105 transition-transform group-hover:ring-2 group-hover:ring-[#5AA5AA]/50 ring-offset-2 ring-offset-slate-50">
                  {contact.avatar}
                </div>
                <span className="text-[10px] font-bold text-slate-700">{contact.name.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center mb-2 mt-2">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1 mt-1">Amount to send</span>
        
        <div className="flex items-center justify-center text-4xl font-extrabold text-slate-800 tracking-tight gap-1 w-full relative">
          <span className={cn("text-2xl text-slate-400 transition-opacity", amount !== "0" ? "opacity-100" : "opacity-50")}>$</span>
          <span className="truncate max-w-[200px]">{amount}</span>
        </div>
        
        <div className="mt-1 px-4 py-1.5 rounded-full bg-[#5AA5AA]/10 text-[#5AA5AA] text-[11px] font-bold border border-[#5AA5AA]/20">
          Balance: $124,563.00
        </div>
      </div>

      {/* Custom Numpad */}
      <div className="grid grid-cols-3 gap-x-4 gap-y-1 w-full mt-auto max-w-[280px] self-center">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0"].map((num) => (
          <button 
            key={num} 
            onClick={() => handleNumpad(num)}
            className="text-2xl font-extrabold text-slate-700 py-2 rounded-2xl hover:bg-white/40 active:bg-white/60 active:scale-95 transition-all outline-none"
          >
            {num}
          </button>
        ))}
        <button 
          onClick={handleBackspace}
          className="text-2xl font-extrabold text-slate-700 py-2 rounded-2xl hover:bg-white/40 active:bg-white/60 active:scale-95 transition-all flex items-center justify-center outline-none"
        >
          ⌫
        </button>
      </div>

      <button 
        onClick={() => navigate('/')}
        className="w-full mt-4 py-2.5 rounded-2xl bg-[#5AA5AA] text-white text-sm font-extrabold shadow-[0_8px_16px_rgba(90,165,170,0.3)] hover:shadow-[0_8px_20px_rgba(90,165,170,0.4)] transition-all hover:-translate-y-0.5 active:translate-y-0 shrink-0"
      >
        Continue
      </button>
    </motion.div>
  );
}
