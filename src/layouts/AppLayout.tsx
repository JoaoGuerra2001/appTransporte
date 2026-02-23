import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Map, FileText, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AppLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50">
      <main className="flex-1 pb-24 overflow-y-auto">
        <Outlet />
      </main>
      
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 px-6 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center h-16">
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => cn(
              "flex flex-col items-center gap-1 transition-colors",
              isActive ? "text-blue-600 dark:text-blue-500" : "text-slate-400 dark:text-slate-500"
            )}
          >
            <LayoutDashboard className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Início</span>
          </NavLink>
          
          <NavLink 
            to="/map" 
            className={({ isActive }) => cn(
              "flex flex-col items-center gap-1 transition-colors",
              isActive ? "text-blue-600 dark:text-blue-500" : "text-slate-400 dark:text-slate-500"
            )}
          >
            <Map className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Mapa</span>
          </NavLink>
          
          <NavLink 
            to="/docs" 
            className={({ isActive }) => cn(
              "flex flex-col items-center gap-1 transition-colors",
              isActive ? "text-blue-600 dark:text-blue-500" : "text-slate-400 dark:text-slate-500"
            )}
          >
            <FileText className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Docs</span>
          </NavLink>
          
          <NavLink 
            to="/setup" 
            className={({ isActive }) => cn(
              "flex flex-col items-center gap-1 transition-colors",
              isActive ? "text-blue-600 dark:text-blue-500" : "text-slate-400 dark:text-slate-500"
            )}
          >
            <Settings className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Config</span>
          </NavLink>
        </div>
      </nav>
    </div>
  );
}
