import { User, Bell, Shield, HelpCircle, LogOut, ChevronRight, Moon, Sun } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useNavigate } from 'react-router-dom';

export default function SetupPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 p-4 pb-24">
      <header className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Definições</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Gerir a sua conta e preferências</p>
      </header>

      <div className="space-y-6">
        {/* Profile Card */}
        <Card className="p-4 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 flex items-center gap-4">
          <img 
            src={user?.photoUrl || "https://i.pravatar.cc/150"} 
            alt="Profile" 
            className="w-16 h-16 rounded-full object-cover border-2 border-slate-100 dark:border-slate-800"
          />
          <div className="flex-1">
            <h2 className="font-bold text-lg">{user?.fullName || 'Utilizador Convidado'}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
            <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-1">Editar Perfil</p>
          </div>
        </Card>

        {/* Settings List */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Geral</h3>
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border-b border-slate-100 dark:border-slate-800 last:border-0">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-slate-400" />
                <span className="font-medium text-sm">Notificações</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border-b border-slate-100 dark:border-slate-800 last:border-0">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-slate-400" />
                <span className="font-medium text-sm">Privacidade e Segurança</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="flex items-center gap-3">
                <Moon className="w-5 h-5 text-slate-400" />
                <span className="font-medium text-sm">Aparência</span>
              </div>
              <span className="text-xs text-slate-400">Modo Escuro</span>
            </button>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Suporte</h3>
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <button className="w-full p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-slate-400" />
                <span className="font-medium text-sm">Ajuda e Suporte</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>

        <Button 
          variant="destructive" 
          className="w-full h-12 font-bold"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5 mr-2" />
          Sair
        </Button>

        <p className="text-center text-xs text-slate-400">
          Versão 1.0.2 • Compilação 2024.10.24
        </p>
      </div>
    </div>
  );
}
