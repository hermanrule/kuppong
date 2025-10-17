import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { LayoutDashboard, BarChart2, Archive, Zap, Award } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  const navigationItems = [
    { title: "Dashboard", url: createPageUrl("Dashboard"), icon: LayoutDashboard },
    { title: "Oversikt", url: createPageUrl("Oversikt"), icon: Zap },
    { title: "Analyse", url: createPageUrl("Analyse"), icon: BarChart2 },
    { title: "Badges", url: createPageUrl("Badges"), icon: Award },
    { title: "Historikk", url: createPageUrl("Historikk"), icon: Archive },
  ];

  return (
    <div className="min-h-screen text-white pb-24 relative overflow-hidden">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
          
          * { 
            font-family: 'Inter', -apple-system, sans-serif;
            -webkit-font-smoothing: antialiased;
          }
          
          body { 
            background: #0a0e27;
            background-image: 
              radial-gradient(at 0% 0%, rgba(59, 130, 246, 0.15) 0px, transparent 50%),
              radial-gradient(at 100% 0%, rgba(139, 92, 246, 0.15) 0px, transparent 50%),
              radial-gradient(at 100% 100%, rgba(236, 72, 153, 0.15) 0px, transparent 50%),
              radial-gradient(at 0% 100%, rgba(16, 185, 129, 0.15) 0px, transparent 50%);
          }

          .card-glass {
            background: rgba(15, 23, 42, 0.7);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(148, 163, 184, 0.1);
            box-shadow: 
              0 0 0 1px rgba(15, 23, 42, 0.05),
              0 8px 32px rgba(0, 0, 0, 0.4),
              inset 0 1px 0 rgba(255, 255, 255, 0.05);
          }

          .card-glass:hover {
            background: rgba(30, 41, 59, 0.8);
            border-color: rgba(148, 163, 184, 0.2);
            transform: translateY(-2px);
            box-shadow: 
              0 0 0 1px rgba(30, 41, 59, 0.1),
              0 12px 48px rgba(0, 0, 0, 0.5),
              inset 0 1px 0 rgba(255, 255, 255, 0.1);
          }

          .card-premium {
            background: linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(10, 14, 39, 0.95) 100%);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(148, 163, 184, 0.15);
            box-shadow: 
              0 4px 6px -1px rgba(0, 0, 0, 0.5),
              0 2px 4px -1px rgba(0, 0, 0, 0.3),
              inset 0 1px 0 rgba(255, 255, 255, 0.05),
              0 0 20px rgba(59, 130, 246, 0.1);
          }

          .card-premium:hover {
            border-color: rgba(59, 130, 246, 0.3);
            box-shadow: 
              0 8px 16px -2px rgba(0, 0, 0, 0.6),
              0 4px 8px -2px rgba(0, 0, 0, 0.4),
              inset 0 1px 0 rgba(255, 255, 255, 0.1),
              0 0 40px rgba(59, 130, 246, 0.2);
            transform: translateY(-2px);
          }

          .gradient-primary { 
            background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
            box-shadow: 0 4px 20px rgba(59, 130, 246, 0.4);
          }
          
          .gradient-success { 
            background: linear-gradient(135deg, #10b981 0%, #06b6d4 100%);
            box-shadow: 0 4px 20px rgba(16, 185, 129, 0.4);
          }
          
          .gradient-danger { 
            background: linear-gradient(135deg, #ef4444 0%, #ec4899 100%);
            box-shadow: 0 4px 20px rgba(239, 68, 68, 0.4);
          }

          .text-neon-blue {
            color: #60a5fa;
            text-shadow: 0 0 10px rgba(96, 165, 250, 0.5);
          }

          .text-neon-green {
            color: #34d399;
            text-shadow: 0 0 10px rgba(52, 211, 153, 0.5);
          }

          .status-win {
            background: linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(6, 182, 212, 0.2) 100%);
            border: 1px solid rgba(16, 185, 129, 0.4);
            box-shadow: 0 0 20px rgba(16, 185, 129, 0.3);
            backdrop-filter: blur(10px);
          }

          .status-loss {
            background: linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%);
            border: 1px solid rgba(239, 68, 68, 0.4);
            box-shadow: 0 0 20px rgba(239, 68, 68, 0.3);
            backdrop-filter: blur(10px);
          }

          .status-pending {
            background: linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%);
            border: 1px solid rgba(59, 130, 246, 0.4);
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
            backdrop-filter: blur(10px);
          }

          @keyframes pulse-glow {
            0%, 100% { 
              box-shadow: 0 0 20px rgba(59, 130, 246, 0.4),
                          0 0 40px rgba(59, 130, 246, 0.2);
            }
            50% { 
              box-shadow: 0 0 30px rgba(59, 130, 246, 0.6),
                          0 0 60px rgba(59, 130, 246, 0.3);
            }
          }

          .pulse-glow {
            animation: pulse-glow 2s ease-in-out infinite;
          }

          @keyframes shimmer {
            0% { background-position: -1000px 0; }
            100% { background-position: 1000px 0; }
          }

          .shimmer {
            background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.2), transparent);
            background-size: 1000px 100%;
            animation: shimmer 3s infinite;
          }

          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }

          .float {
            animation: float 6s ease-in-out infinite;
          }

          ::-webkit-scrollbar {
            width: 10px;
            background: rgba(10, 14, 39, 0.5);
          }

          ::-webkit-scrollbar-track {
            background: rgba(15, 23, 42, 0.5);
          }

          ::-webkit-scrollbar-thumb {
            background: linear-gradient(180deg, #3b82f6, #8b5cf6);
            border-radius: 5px;
          }

          ::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(180deg, #60a5fa, #a78bfa);
          }

          .bg-pattern {
            position: fixed;
            inset: 0;
            background-image: 
              linear-gradient(rgba(59, 130, 246, 0.02) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.02) 1px, transparent 1px);
            background-size: 50px 50px;
            pointer-events: none;
            z-index: 0;
          }

          .orb {
            position: fixed;
            border-radius: 50%;
            filter: blur(80px);
            opacity: 0.3;
            pointer-events: none;
            z-index: 0;
          }

          .orb-blue {
            width: 600px;
            height: 600px;
            background: radial-gradient(circle, #3b82f6 0%, transparent 70%);
            top: -300px;
            left: -300px;
            animation: float 20s ease-in-out infinite;
          }

          .orb-purple {
            width: 500px;
            height: 500px;
            background: radial-gradient(circle, #8b5cf6 0%, transparent 70%);
            bottom: -250px;
            right: -250px;
            animation: float 15s ease-in-out infinite reverse;
          }

          .orb-pink {
            width: 400px;
            height: 400px;
            background: radial-gradient(circle, #ec4899 0%, transparent 70%);
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            animation: float 25s ease-in-out infinite;
          }

          input, textarea, select {
            background: rgba(10, 14, 39, 0.8) !important;
            border-color: rgba(148, 163, 184, 0.2) !important;
            color: white !important;
          }

          input::placeholder, textarea::placeholder {
            color: rgba(148, 163, 184, 0.5) !important;
          }

          button {
            background: rgba(15, 23, 42, 0.8);
          }

          .bg-white {
            background: rgba(15, 23, 42, 0.8) !important;
          }
        `}
      </style>

      <div className="bg-pattern" />
      <div className="orb orb-blue" />
      <div className="orb orb-purple" />
      <div className="orb orb-pink" />

      <main className="relative z-10">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-safe">
        <div className="max-w-md mx-auto pb-4">
          <div className="card-glass rounded-3xl p-3 border border-white/10">
            <div className="flex justify-around items-center">
              {navigationItems.map((item) => {
                const isActive = location.pathname === item.url;
                return (
                  <Link
                    key={item.title}
                    to={item.url}
                    className={`flex flex-col items-center gap-1.5 px-4 py-3 rounded-2xl transition-all relative ${
                      isActive 
                        ? 'bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30' 
                        : 'hover:bg-white/5'
                    }`}
                  >
                    {isActive && (
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl" />
                    )}
                    <item.icon className={`w-5 h-5 relative z-10 ${
                      isActive ? 'text-blue-400' : 'text-slate-400'
                    }`} />
                    <span className={`text-[10px] font-bold tracking-wide relative z-10 ${
                      isActive ? 'text-blue-300' : 'text-slate-500'
                    }`}>
                      {item.title}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
