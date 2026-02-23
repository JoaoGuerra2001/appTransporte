import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Info, CheckCircle, Camera, AlertTriangle, Plus, CheckSquare } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

interface ChecklistItem {
  id: string;
  label: string;
  status: 'OK' | 'NOK' | null;
}

interface PhotoItem {
  id: string;
  label: string;
  required: boolean;
  url: string | null;
}

export default function PickupChecklist() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [items, setItems] = useState<ChecklistItem[]>([
    { id: 'structure', label: 'Integridade Estrutural do Contentor', status: null },
    { id: 'seal', label: 'Presença e Correspondência do Selo', status: null },
    { id: 'cleanliness', label: 'Limpeza Interna/Externa', status: null },
    { id: 'locking', label: 'Barras de Bloqueio Funcionais', status: null },
  ]);
  const [photos, setPhotos] = useState<PhotoItem[]>([
    { id: 'full_container', label: 'Contentor Completo', required: true, url: 'https://images.unsplash.com/photo-1494412574643-35d324688133?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
    { id: 'container_id', label: 'ID do Contentor', required: true, url: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
    { id: 'seal_photo', label: 'Foto do Selo', required: true, url: null },
    { id: 'damages', label: 'Danos', required: false, url: null },
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch existing checklist state if any
    const fetchChecklist = async () => {
      try {
        const res = await fetch(`/api/manifests/${id}/checklist`);
        const data = await res.json();
        if (data.items) setItems(JSON.parse(data.items));
        // Use mock photos if none exist for demo purposes, otherwise use fetched
        if (data.photos && JSON.parse(data.photos).length > 0) {
             setPhotos(JSON.parse(data.photos));
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchChecklist();
  }, [id]);

  const handleStatusChange = (itemId: string, status: 'OK' | 'NOK') => {
    setItems(items.map(item => item.id === itemId ? { ...item, status } : item));
  };

  const handlePhotoUpload = (photoId: string) => {
    // Simulate upload
    const mockUrl = `https://picsum.photos/seed/${photoId}/300/300`;
    setPhotos(photos.map(photo => photo.id === photoId ? { ...photo, url: mockUrl } : photo));
  };

  const saveChecklist = async () => {
    try {
      await fetch(`/api/manifests/${id}/checklist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, photos }),
      });
      // Navigate to Proof of Delivery or back to Dashboard
      navigate(`/manifest/${id}/delivery`);
    } catch (error) {
      console.error(error);
    }
  };

  const completedTasks = items.filter(i => i.status !== null).length + photos.filter(p => p.url !== null).length;
  const totalTasks = items.length + photos.length;
  const progress = (completedTasks / totalTasks) * 100;
  const isComplete = items.every(i => i.status !== null) && photos.filter(p => p.required).every(p => p.url !== null);

  if (loading) return <div className="p-8 text-center text-white">A carregar...</div>;

  return (
    <div className="min-h-screen bg-[#101922] text-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-[#101922]/90 backdrop-blur-md border-b border-slate-800 p-4 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <div className="text-center">
          <h1 className="text-lg font-bold">Checklist de Recolha</h1>
          <p className="text-xs text-slate-400 font-mono">{id}</p>
        </div>
        <button className="p-2 hover:bg-slate-800 rounded-full transition-colors">
          <Info className="w-6 h-6 text-white" />
        </button>
      </header>

      <main className="flex-1 p-4 pb-32 space-y-8 overflow-y-auto">
        {/* Progress Card */}
        <div className="bg-[#1e293b] rounded-xl p-5 border border-slate-800 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-base font-semibold text-white">Conclusão Total</h2>
            <span className="text-blue-400 text-sm font-bold">{completedTasks}/{totalTasks} Tarefas</span>
          </div>
          <div className="h-2.5 w-full bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-500 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Verification Checklist */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-blue-500" />
            <h2 className="text-lg font-bold text-white">Checklist de Verificação</h2>
          </div>
          
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-[#1e293b] rounded-xl border border-slate-800 shadow-sm">
                <span className="text-sm font-medium text-slate-200 max-w-[60%]">{item.label}</span>
                
                <div className="flex bg-[#0f172a] p-1 rounded-lg border border-slate-800">
                  <button 
                    onClick={() => handleStatusChange(item.id, 'OK')}
                    className={cn(
                      "px-4 py-1.5 text-xs font-bold rounded-md transition-all duration-200",
                      item.status === 'OK' 
                        ? "bg-green-500 text-white shadow-sm" 
                        : "text-slate-400 hover:text-slate-200"
                    )}
                  >
                    OK
                  </button>
                  <button 
                    onClick={() => handleStatusChange(item.id, 'NOK')}
                    className={cn(
                      "px-4 py-1.5 text-xs font-bold rounded-md transition-all duration-200",
                      item.status === 'NOK' 
                        ? "bg-red-500 text-white shadow-sm" 
                        : "text-slate-400 hover:text-slate-200"
                    )}
                  >
                    NOK
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Mandatory Photos */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-blue-500" />
            <h2 className="text-lg font-bold text-white">Fotos Obrigatórias</h2>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            {photos.map((photo) => (
              <div 
                key={photo.id}
                onClick={() => handlePhotoUpload(photo.id)}
                className={cn(
                  "relative aspect-square rounded-xl overflow-hidden cursor-pointer group border transition-all",
                  photo.url 
                    ? "border-slate-700" 
                    : "border-dashed border-slate-600 bg-[#1e293b] hover:bg-slate-800"
                )}
              >
                {photo.url ? (
                  <>
                    <img 
                      src={photo.url} 
                      alt={photo.label} 
                      className="w-full h-full object-cover transition-transform group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
                      <div className="bg-white rounded-full p-1 mb-2">
                        <CheckCircle className="w-5 h-5 text-green-600 fill-current" />
                      </div>
                      <span className="text-[10px] font-bold text-white uppercase tracking-wider px-2 text-center">
                        {photo.label}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                      <Camera className="w-5 h-5 text-slate-400" />
                    </div>
                    <p className="text-xs font-medium text-slate-300 mb-1">{photo.label}</p>
                    {photo.required && (
                      <span className="text-[9px] font-bold text-red-400 uppercase tracking-wider">Obrigatório</span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-[#101922] border-t border-slate-800 z-20">
        <div className="max-w-md mx-auto space-y-3">
          {!isComplete && (
            <div className="flex items-center gap-2 text-red-400 text-xs font-medium justify-center animate-pulse">
              <AlertTriangle className="w-4 h-4" />
              <span>Por favor complete todos os itens obrigatórios</span>
            </div>
          )}
          <button 
            onClick={saveChecklist}
            disabled={!isComplete}
            className={cn(
              "w-full h-14 rounded-xl font-bold text-base transition-all flex items-center justify-center",
              isComplete 
                ? "bg-[#1e293b] text-white hover:bg-slate-700 border border-slate-600 shadow-lg" 
                : "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-800"
            )}
          >
            Guardar e Continuar
          </button>
        </div>
      </footer>
    </div>
  );
}
