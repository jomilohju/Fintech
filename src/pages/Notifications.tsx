import { motion } from "motion/react";
import { GlassCard } from "../components/GlassCard";
import { ArrowLeft, ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "../lib/utils";

const NOTIFICATIONS = [
  { id: 1, title: "Transfer Received", desc: "You received $450.00 from Emma Watson", time: "2 hours ago", type: "receive", read: false },
  { id: 2, title: "Payment Sent", desc: "You sent $3,420.00 to Apple Inc.", time: "4 hours ago", type: "send", read: false },
  { id: 3, title: "Subscription Renewed", desc: "Your Figma subscription ($45.00) was renewed.", time: "Yesterday", type: "send", read: true },
  { id: 4, title: "Security Alert", desc: "New login detected from Safari on Mac.", time: "Yesterday", type: "alert", read: true },
];

export function Notifications() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col gap-4 w-full relative"
    >
      <div className="flex items-center justify-between mt-2 px-2">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-full bg-white/60 backdrop-blur-md border border-white/80 flex items-center justify-center text-slate-700 shadow-sm hover:bg-white transition-colors outline-none focus:ring-2 focus:ring-[#5AA5AA]/50"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Notifications</h1>
        </div>
        <button className="text-[11px] font-bold text-[#5AA5AA] uppercase tracking-wider">Mark all read</button>
      </div>

      <div className="flex flex-col gap-3 mt-4">
        {NOTIFICATIONS.map((notif) => (
          <GlassCard key={notif.id} className={cn("p-3 flex items-start gap-3 transition-all relative overflow-hidden", notif.read ? "opacity-75" : "bg-white/80")}>
            {!notif.read && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#5AA5AA]" />
            )}
            <div className={cn("w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5", 
              notif.type === "receive" ? "bg-emerald-100 text-emerald-600" :
              notif.type === "send" ? "bg-rose-100 text-rose-600" :
              "bg-amber-100 text-amber-600"
            )}>
              {notif.type === "receive" ? <ArrowDownRight className="w-4 h-4" /> : 
               notif.type === "send" ? <ArrowUpRight className="w-4 h-4" /> : 
               <span className="text-sm">⚠️</span>}
            </div>
            <div className="flex flex-col gap-1">
              <h3 className={cn("text-sm font-bold", notif.read ? "text-slate-600" : "text-slate-800")}>{notif.title}</h3>
              <p className="text-xs font-medium text-slate-500 leading-snug">{notif.desc}</p>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{notif.time}</span>
            </div>
          </GlassCard>
        ))}
      </div>
    </motion.div>
  );
}
