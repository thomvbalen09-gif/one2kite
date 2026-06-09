import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Layout() {
  const [showChat, setShowChat] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />

      {/* Floating Chat/WhatsApp Button */}
      <button 
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-accent-500 rounded-full flex items-center justify-center shadow-xl hover:bg-accent-600 transition-colors z-50 text-slate-900 shadow-accent-500/30"
        aria-label="Contact via chat"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Mock Chat Window */}
      <div className={cn(
        "fixed bottom-24 right-6 w-80 bg-white rounded-2xl shadow-2xl z-50 border border-slate-100 transition-all origin-bottom-right duration-300",
        showChat ? "scale-100 opacity-100 pointer-events-auto" : "scale-90 opacity-0 pointer-events-none"
      )}>
        <div className="p-4 bg-secondary-600 rounded-t-2xl text-white">
          <h4 className="font-heading font-medium">One2Kite Support</h4>
          <p className="text-xs text-slate-300">We reageren meestal binnen 1 uur</p>
        </div>
        <div className="p-4 h-64 overflow-y-auto bg-slate-50 flex flex-col gap-3">
          <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm text-sm border border-slate-100 self-start max-w-[85%]">
            Hi! 👋 Wil je een les boeken of heb je een vraag?
          </div>
        </div>
        <div className="p-4 bg-white rounded-b-2xl border-t border-slate-100 flex gap-2">
          <input type="text" placeholder="Typ je bericht..." className="flex-1 text-sm bg-slate-100 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary-500" />
          <button className="bg-primary-500 text-white rounded-lg px-3 py-2 text-sm font-medium">Stuur</button>
        </div>
      </div>
    </div>
  );
}
