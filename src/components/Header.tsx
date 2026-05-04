import { Search, Bell } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

export function Header() {
  const navigate = useNavigate();

  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="absolute top-0 left-0 pt-10 pb-4 px-5 flex items-center justify-between z-50 w-full bg-slate-100/30 backdrop-blur-md border-b border-white/20"
    >
      <div 
        className="flex items-center gap-3 cursor-pointer group"
        onClick={() => navigate('/profile')}
      >
        <div className="w-11 h-11 rounded-full bg-white p-[2px] shadow-[0_0_15px_rgba(90,165,170,0.3)] group-hover:scale-105 transition-transform">
          <div className="w-full h-full rounded-full overflow-hidden border border-white/60 bg-[#e2e8f0]">
            <img src="https://api.dicebear.com/9.x/notionists/svg?seed=AlexM&backgroundColor=transparent" alt="User avatar" className="w-full h-full object-cover scale-110 translate-y-0.5" />
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-0.5">Good Morning</span>
          <span className="text-base font-extrabold text-slate-800 leading-none tracking-tight group-hover:text-[#5AA5AA] transition-colors">AFOLABI Daniel</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-md border border-white/80 flex items-center justify-center text-slate-700 shadow-sm hover:bg-white hover:scale-105 transition-all outline-none focus:ring-2 focus:ring-[#5AA5AA]/50">
          <Search className="w-4 h-4" strokeWidth={2.5} />
        </button>
        <button 
          onClick={() => navigate('/notifications')}
          className="relative w-10 h-10 rounded-full bg-white/60 backdrop-blur-md border border-white/80 flex items-center justify-center text-slate-700 shadow-sm hover:bg-white hover:scale-105 transition-all outline-none focus:ring-2 focus:ring-[#5AA5AA]/50"
        >
          <Bell className="w-4 h-4" strokeWidth={2.5} />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#5AA5AA] rounded-full border border-white" />
        </button>
      </div>
    </motion.header>
  );
}
