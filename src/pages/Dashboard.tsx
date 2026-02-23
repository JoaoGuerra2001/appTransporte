import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

interface Manifest {
  id: number;
  trackingNumber: string;
  status: 'PENDING' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED';
  pickupLocation: string;
  deliveryLocation: string;
  pickupTimeStart: string;
  deliveryTimeStart: string;
  deliveryTimeEnd: string;
}

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [manifests, setManifests] = useState<Manifest[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchManifests = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/manifests');
      const data = await res.json();
      setManifests(data);
    } catch (error) {
      console.error('Failed to fetch manifests', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchManifests();
  }, []);

  const stats = {
    pending: manifests.filter(m => m.status === 'PENDING' || m.status === 'ASSIGNED').length,
    active: manifests.filter(m => m.status === 'IN_PROGRESS').length,
    done: manifests.filter(m => m.status === 'COMPLETED').length,
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased">
      <header className="sticky top-0 z-40 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center px-4 py-3 justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div 
                className="size-10 rounded-full bg-slate-200 dark:bg-slate-700 bg-cover bg-center border-2 border-blue-600/20" 
                style={{ backgroundImage: `url("${user?.photoUrl || "https://i.pravatar.cc/150"}")` }}
              >
              </div>
              <div className="absolute bottom-0 right-0 size-3 bg-green-500 rounded-full border-2 border-slate-950 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight">{user?.fullName || 'Convidado'}</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">ID: #{user?.id ? 9940 + user.id : '----'} • <span className="text-green-500 font-medium uppercase tracking-wider text-[10px]">Online</span></p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={fetchManifests}
              className="flex items-center justify-center size-9 bg-slate-200/50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-300 rounded-lg active:scale-95 transition-transform"
            >
              <span className={cn("material-symbols-outlined text-xl", loading && "animate-spin")}>sync</span>
            </button>
            <button 
              onClick={() => navigate('/create-service')}
              className="flex items-center gap-1.5 px-3 h-9 bg-blue-600 text-white rounded-lg font-bold text-sm shadow-lg shadow-blue-600/20 active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-lg">add_box</span>
              <span>Novo</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto pb-32">
        <section className="grid grid-cols-3 gap-3 p-4">
          <div className="flex flex-col items-center justify-center p-3 bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700/50">
            <span className="text-slate-500 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider">Pendente</span>
            <span className="text-2xl font-bold mt-1">{stats.pending}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-3 bg-orange-500/10 dark:bg-orange-500/10 rounded-xl border border-orange-500/20">
            <span className="text-orange-600 dark:text-orange-400 text-[11px] font-bold uppercase tracking-wider">Ativo</span>
            <span className="text-2xl font-bold mt-1 text-orange-600 dark:text-orange-400">{stats.active}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-3 bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700/50">
            <span className="text-slate-500 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider">Concluído</span>
            <span className="text-2xl font-bold mt-1">{stats.done}</span>
          </div>
        </section>

        <div className="px-4 py-2 flex items-center justify-between">
          <h2 className="text-lg font-bold">Manifestos de Hoje</h2>
          <span className="text-xs text-slate-500 font-medium">{format(new Date(), 'MMM d, yyyy')}</span>
        </div>

        <div className="flex flex-col gap-4 p-4">
          {manifests.map((manifest) => (
            <Link 
              key={manifest.id} 
              to={`/manifest/${manifest.trackingNumber}`}
              className={cn(
                "block bg-white dark:bg-slate-800 rounded-xl border-l-4 shadow-sm overflow-hidden transition-all",
                manifest.status === 'IN_PROGRESS' ? "border-orange-500" : 
                manifest.status === 'ASSIGNED' ? "border-blue-600 opacity-90" : 
                "border-slate-300 dark:border-slate-700 bg-white/50 dark:bg-slate-800/40 grayscale"
              )}
            >
              <div className="p-4">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">ID do Manifesto</p>
                    <h3 className={cn("text-lg font-mono font-bold", manifest.status === 'COMPLETED' ? "text-slate-400 dark:text-slate-500" : "text-slate-900 dark:text-white")}>
                      {manifest.trackingNumber}
                    </h3>
                  </div>
                  <span className={cn(
                    "px-2 py-1 text-[10px] font-bold rounded uppercase",
                    manifest.status === 'IN_PROGRESS' ? "bg-orange-500/10 text-orange-600 dark:text-orange-400" :
                    manifest.status === 'ASSIGNED' ? "bg-blue-600/10 text-blue-600" :
                    "bg-slate-200 dark:bg-slate-700 text-slate-500"
                  )}>
                    {manifest.status === 'IN_PROGRESS' ? 'Em Curso' : 
                     manifest.status === 'ASSIGNED' ? 'Atribuído' : 
                     manifest.status === 'COMPLETED' ? 'Concluído' : 'Pendente'}
                  </span>
                </div>

                <div className="flex items-center gap-4 my-4">
                  <div className="flex flex-col items-center gap-1">
                    <span className={cn("material-symbols-outlined text-lg", manifest.status === 'COMPLETED' ? "text-slate-300 dark:text-slate-600" : "text-slate-400")}>
                      {manifest.status === 'COMPLETED' ? 'check_circle' : 'radio_button_checked'}
                    </span>
                    <div className="w-0.5 h-6 bg-slate-200 dark:bg-slate-700 border-dashed border-l"></div>
                    <span className={cn("material-symbols-outlined text-lg", manifest.status === 'IN_PROGRESS' ? "text-blue-600" : manifest.status === 'COMPLETED' ? "text-slate-300 dark:text-slate-600" : "text-slate-400")}>
                      location_on
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col gap-4">
                    <div>
                      <p className={cn("text-xs", manifest.status === 'COMPLETED' ? "text-slate-400" : "text-slate-500")}>Recolha</p>
                      <p className={cn("font-bold text-sm", manifest.status === 'COMPLETED' ? "text-slate-400" : "")}>{manifest.pickupLocation}</p>
                    </div>
                    <div>
                      <p className={cn("text-xs", manifest.status === 'COMPLETED' ? "text-slate-400" : "text-slate-500")}>Entrega</p>
                      <p className={cn("font-bold text-sm", manifest.status === 'COMPLETED' ? "text-slate-400" : "")}>{manifest.deliveryLocation}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700/50">
                  <div className={cn("flex items-center gap-1.5", manifest.status === 'COMPLETED' ? "text-slate-400" : "text-slate-500 dark:text-slate-400")}>
                    <span className="material-symbols-outlined text-sm">
                      {manifest.status === 'COMPLETED' ? 'task_alt' : 'schedule'}
                    </span>
                    <span className="text-xs font-medium">
                      {manifest.status === 'COMPLETED' 
                        ? `Entregue às ${format(new Date(manifest.deliveryTimeEnd), 'HH:mm')}`
                        : `${format(new Date(manifest.pickupTimeStart), 'HH:mm')} - ${format(new Date(manifest.deliveryTimeStart), 'HH:mm')}`
                      }
                    </span>
                  </div>
                  {manifest.status !== 'COMPLETED' && (
                    <button className="flex items-center gap-1 text-blue-600 font-bold text-sm">
                      {manifest.status === 'IN_PROGRESS' ? 'Ver Rota' : 'Detalhes'}
                      <span className="material-symbols-outlined text-base">chevron_right</span>
                    </button>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <div className="fixed bottom-24 right-4 z-50">
        <button 
          onClick={() => navigate('/create-service')}
          className="flex items-center justify-center size-14 bg-blue-600 text-white rounded-full shadow-[0_8px_24px_-4px_rgba(19,127,236,0.4)] active:scale-90 transition-transform"
        >
          <span className="material-symbols-outlined text-3xl">add_circle</span>
        </button>
      </div>
    </div>
  );
}
