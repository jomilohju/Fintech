import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { Shield, Bell, HelpCircle, LogOut, ChevronRight } from "lucide-react";

export function Profile() {
  const menuItems = [
    { icon: Shield, label: "Security & Privacy" },
    { icon: Bell, label: "Notifications" },
    { icon: HelpCircle, label: "Help & Support" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-5 w-full"
    >
      <div className="flex flex-col items-center justify-center text-center mt-6 mb-2">
        <div className="relative w-28 h-28 rounded-full shadow-[0_12px_30px_rgba(90,165,170,0.25)] mb-4">
          <div className="w-full h-full rounded-full overflow-hidden border-[4px] border-white bg-[#e2e8f0]">
            <img src="https://api.dicebear.com/9.x/notionists/svg?seed=AlexM&backgroundColor=transparent" alt="User avatar" className="w-full h-full object-cover scale-110 translate-y-1" />
          </div>
          <div className="absolute bottom-1 right-1 w-7 h-7 bg-[#5AA5AA] rounded-full border-[3px] border-white flex items-center justify-center shadow-sm">
             <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        </div>
        
        <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">AFOLABI Daniel</h2>
        <p className="text-[10px] font-black text-[#5AA5AA] bg-[#5AA5AA]/10 px-4 py-1.5 rounded-full inline-block mt-1 tracking-widest uppercase shadow-sm">Pro Member</p>
      </div>

      <div className="flex flex-col gap-2 mt-4">
        <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-2">Preferences</h3>
        {menuItems.map((item, index) => (
          <GlassCard key={index} className="p-2.5 flex items-center justify-between cursor-pointer hover:bg-white/80 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm">
                <item.icon className="w-4 h-4 text-slate-600" />
              </div>
              <span className="font-bold text-slate-700 text-sm">{item.label}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </GlassCard>
        ))}
      </div>

      <GlassCard className="p-2.5 flex items-center justify-between cursor-pointer hover:bg-rose-50/50 transition-colors mt-2 text-rose-500 group">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white group-hover:bg-rose-100 flex items-center justify-center shadow-sm transition-colors">
            <LogOut className="w-4 h-4" />
          </div>
          <span className="font-bold text-sm">Log Out</span>
        </div>
      </GlassCard>
    </motion.div>
  );
}
