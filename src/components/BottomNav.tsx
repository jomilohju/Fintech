import { LayoutDashboard, Wallet, ArrowRightLeft, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "../lib/utils";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Home", path: "/" },
  { icon: Wallet, label: "Cards", path: "/cards" },
  { icon: ArrowRightLeft, label: "Swap", path: "/swap" },
  { icon: User, label: "Profile", path: "/profile" },
];

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  // Hide bottom nav on specific pages
  const hideNav = ["/transfer", "/deposit", "/notifications"].includes(location.pathname);

  return (
    <AnimatePresence>
      {!hideNav && (
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.5, type: "spring", bounce: 0.4 }}
          className="absolute bottom-6 left-6 right-6 h-[72px] bg-white/70 backdrop-blur-2xl backdrop-saturate-200 border border-white/80 rounded-[28px] px-6 flex items-center justify-between z-50 shadow-[0_20px_40px_rgba(90,165,170,0.15)]"
        >
          {NAV_ITEMS.map((item) => {
            const active = location.pathname === item.path;
            return (
              <button
                key={item.label}
                onClick={() => navigate(item.path)}
                className={cn(
                  "flex flex-col items-center justify-center transition-all duration-300 relative group w-14 h-14 rounded-2xl",
                  active 
                    ? "text-[#5AA5AA]" 
                    : "text-slate-400 hover:text-slate-700"
                )}
              >
                {active && (
                  <motion.div 
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-[#5AA5AA]/10 rounded-2xl border border-[#5AA5AA]/20 shadow-sm" 
                  />
                )}
                <item.icon className={cn("w-6 h-6 transition-transform duration-300 relative z-10", active ? "scale-110 md:scale-100 stroke-[2.5px]" : "group-hover:scale-110 stroke-2")} />
                {active && (
                  <span className="text-[9px] font-bold tracking-wide mt-1 relative z-10">
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
