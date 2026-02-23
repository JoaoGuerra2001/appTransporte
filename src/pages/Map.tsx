import { MapPin, Navigation } from 'lucide-react';

export default function MapPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1748&q=80')] bg-cover bg-center opacity-50 grayscale"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-transparent to-slate-950/80"></div>
      
      <div className="relative z-10 p-6 flex flex-col items-center justify-center h-[80vh] text-center space-y-4">
        <div className="w-20 h-20 bg-blue-600/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-blue-500/30 animate-pulse">
          <MapPin className="w-10 h-10 text-blue-500" />
        </div>
        <h2 className="text-2xl font-bold">Rastreamento em Tempo Real</h2>
        <p className="text-slate-400 max-w-xs">
          O módulo de rastreamento de frota em tempo real e otimização de rotas está a ser configurado para a sua região.
        </p>
        <button className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold text-sm flex items-center gap-2 transition-colors border border-slate-700">
          <Navigation className="w-4 h-4" />
          Ver Rotas Estáticas
        </button>
      </div>
    </div>
  );
}
