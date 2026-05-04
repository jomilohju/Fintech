import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { CreditCard, Plus, Lock, Settings2, Trash2 } from "lucide-react";
import React, { useState } from "react";
import { cn } from "../lib/utils";

export function Cards() {
  const [activeTab, setActiveTab] = useState<"card" | "subs">("card");
  
  // Card Tilt Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const subscriptions = [
    { id: 1, name: "Netflix", amount: "$15.99", date: "Next billing: Oct 12", active: true, icon: "🎬" },
    { id: 2, name: "Spotify Premium", amount: "$9.99", date: "Next billing: Oct 15", active: true, icon: "🎧" },
    { id: 3, name: "Figma Pro", amount: "$45.00", date: "Next billing: Oct 28", active: true, icon: "🎨" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-5 w-full overflow-x-hidden"
    >
      {/* Interactive Physical Card Mockup */}
      <div 
        className="px-2 perspective-[1000px]" 
        style={{ perspective: "1000px" }}
      >
        <motion.div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative w-full h-[220px] rounded-2xl cursor-grab active:cursor-grabbing"
        >
          {/* Liquid Glass Metallic white physical card */}
          <div 
            className="absolute inset-0 bg-white/90 overflow-hidden group flex flex-col justify-between p-6 px-8 rounded-2xl border border-white/60 text-slate-800 backdrop-blur-[40px]"
            style={{
              boxShadow: "inset 0 -35px 50px -20px #5AA5AA, inset 0 -20px 32px -10px rgba(90,165,170,0.5), inset 0 -2px 10px rgba(255,255,255,0.8), inset 0 -50px 60px -20px rgba(34,90,95,0.15), 0 10px 30px -10px rgba(0,0,0,0.1)"
            }}
          >
            
            {/* Metallic shine effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent opacity-60 pointer-events-none mix-blend-overlay" />
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#5AA5AA]/10 blur-[60px] rounded-full mix-blend-screen pointer-events-none group-active:scale-110 transition-transform duration-500" />
            
            <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-slate-400/20 to-transparent opacity-50 pointer-events-none" />

            <div className="flex justify-between items-start relative z-10 translate-z-[40px]">
              <div className="text-xl font-bold tracking-widest italic opacity-90">Liqvid</div>
              <svg width="40" height="24" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-80">
                <circle cx="12" cy="12" r="12" fill="currentColor" fillOpacity="0.3"/>
                <circle cx="28" cy="12" r="12" fill="currentColor" fillOpacity="0.3"/>
              </svg>
            </div>

            {/* Golden Chip */}
            <div className="relative z-10 mt-3 translate-z-[40px]">
              <div className="w-10 h-8 rounded bg-gradient-to-br from-yellow-100 via-yellow-300 to-yellow-500 opacity-90 border border-yellow-600/50 shadow-sm flex items-center justify-center overflow-hidden">
                <div className="w-full h-[1px] bg-yellow-700/20 absolute top-[30%]" />
                <div className="w-full h-[1px] bg-yellow-700/20 absolute top-[70%]" />
                <div className="w-[1px] h-full bg-yellow-700/20 absolute left-[30%]" />
                <div className="w-[1px] h-full bg-yellow-700/20 absolute left-[70%]" />
                <div className="w-3 h-4 border border-yellow-700/30 rounded-sm" />
              </div>
            </div>

            <div className="relative z-10 mt-auto translate-z-[50px] flex justify-between items-end drop-shadow-sm">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] opacity-60 mb-1 text-slate-500">Cardholder</p>
                  <p className="font-extrabold tracking-wide text-sm text-slate-800">AFOLABI Daniel</p>
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] opacity-60 mb-1 text-slate-500">Expires</p>
                  <p className="font-extrabold tracking-wide text-sm text-slate-800">12/28</p>
                </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="px-2 mt-2">
        <div className="flex bg-white/60 border border-white/80 p-1 rounded-2xl relative shadow-inner">
          <button 
            onClick={() => setActiveTab("card")}
            className={cn("flex-1 py-2 text-xs font-extrabold rounded-xl transition-all z-10", activeTab === "card" ? "text-slate-800" : "text-slate-500")}
          >
            Card Details
          </button>
          <button 
            onClick={() => setActiveTab("subs")}
            className={cn("flex-1 py-2 text-xs font-extrabold rounded-xl transition-all z-10", activeTab === "subs" ? "text-slate-800" : "text-slate-500")}
          >
            Subscriptions
          </button>
          <motion.div 
            layout
            className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-xl shadow-sm border border-transparent"
            animate={{ left: activeTab === "card" ? "4px" : "calc(50%)" }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        </div>
      </div>

      <div className="px-2 mt-2 w-full">
        {activeTab === "card" && (
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-3">
            {/* Constraints & Controls */}
            <div className="grid grid-cols-2 gap-3">
              <GlassCard className="p-3 flex flex-col gap-2 items-center justify-center cursor-pointer hover:bg-white/80 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-white/60 flex items-center justify-center text-slate-700 group-hover:bg-blue-50 group-hover:text-[#00c6e6] transition-colors shadow-sm">
                  <Lock className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-800">Freeze Card</span>
              </GlassCard>
              <GlassCard className="p-3 flex flex-col gap-2 items-center justify-center cursor-pointer hover:bg-white/80 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-white/60 flex items-center justify-center text-slate-700 group-hover:bg-white transition-colors shadow-sm">
                  <Settings2 className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-slate-800">Settings</span>
              </GlassCard>
            </div>

            <GlassCard className="p-3 flex items-center justify-center gap-2 border-dashed border-2 border-slate-300 bg-transparent cursor-pointer hover:bg-white/60 transition-colors mt-2 shadow-none">
              <Plus className="w-4 h-4 text-slate-500" />
              <span className="text-sm font-bold text-slate-800">Add New Card</span>
            </GlassCard>
          </motion.div>
        )}

        {activeTab === "subs" && (
          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-3">
            {subscriptions.map((sub) => (
              <GlassCard key={sub.id} className="p-3 flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-lg shadow-sm border border-slate-100">
                    {sub.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-800">{sub.name}</h3>
                    <p className="text-[10px] font-bold text-slate-500">{sub.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 flex-row-reverse sm:flex-row">
                  <button className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-extrabold text-slate-800">{sub.amount}</span>
                </div>
              </GlassCard>
            ))}
          </motion.div>
        )}
      </div>

    </motion.div>
  );
}
