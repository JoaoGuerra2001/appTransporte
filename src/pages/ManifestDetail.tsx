import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { ChevronLeft, MoreVertical, MapPin, Clock, Phone, Navigation, FileText, CheckCircle, Truck, Package, Anchor, User, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

interface Manifest {
  id: number;
  trackingNumber: string;
  status: string;
  pickupLocation: string;
  pickupAddress: string;
  deliveryLocation: string;
  deliveryAddress: string;
  pickupTimeStart: string;
  containerNumber: string;
  containerType: string;
  sealNumber: string;
  coordinatorName: string;
  documents: string; // JSON string
  notes?: string;
}

export default function ManifestDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [manifest, setManifest] = useState<Manifest | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchManifest = async () => {
      try {
        const res = await fetch(`/api/manifests/${id}`);
        if (!res.ok) throw new Error('Manifest not found');
        const data = await res.json();
        setManifest(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchManifest();
  }, [id]);

  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (!manifest) return <div className="p-8 text-center">Manifest not found</div>;

  const documents = JSON.parse(manifest.documents || '[]');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 p-4 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="text-center">
          <h1 className="text-base font-bold">Serviço #{manifest.trackingNumber.split('-')[1]}</h1>
          <p className="text-xs text-slate-400">Entrega Prioritária</p>
        </div>
        <button className="p-2 hover:bg-slate-800 rounded-full transition-colors">
          <MoreVertical className="w-6 h-6" />
        </button>
      </header>

      <main className="p-4 space-y-6">
        {/* Timeline Card */}
        <Card className="bg-slate-900 border-slate-800 p-6">
          <div className="relative pl-4 space-y-8">
            {/* Vertical Line */}
            <div className="absolute left-[23px] top-2 bottom-2 w-0.5 bg-slate-800"></div>

            {/* Steps */}
            <div className="relative flex gap-4">
              <div className="z-10 flex items-center justify-center w-6 h-6 rounded-full bg-green-500 ring-4 ring-slate-900">
                <CheckCircle className="w-4 h-4 text-slate-900" />
              </div>
              <div>
                <p className="text-sm font-bold">Atribuído</p>
                <p className="text-xs text-slate-500">24 Out, 08:30</p>
              </div>
            </div>

            <div className="relative flex gap-4">
              <div className="z-10 flex items-center justify-center w-10 h-10 -ml-2 rounded-full bg-blue-600 ring-4 ring-slate-900 shadow-lg shadow-blue-600/20">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <div className="py-1">
                <p className="text-sm font-bold text-blue-500">A Caminho</p>
                <p className="text-xs text-slate-500">Ativo Agora</p>
              </div>
            </div>

            <div className="relative flex gap-4">
              <div className="z-10 flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 ring-4 ring-slate-900">
                <MapPin className="w-3 h-3 text-slate-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-400">Chegou</p>
                <p className="text-xs text-slate-500">Chegada pendente</p>
              </div>
            </div>

            <div className="relative flex gap-4">
              <div className="z-10 flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 ring-4 ring-slate-900">
                <Package className="w-3 h-3 text-slate-400" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-400">Em Trânsito</p>
                <p className="text-xs text-slate-500">Estimado 25 Out</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Cargo Details */}
        <div>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Detalhes da Carga</h3>
          <Card className="bg-slate-900 border-slate-800 p-4 mb-4">
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase">Número do Contentor</p>
                <p className="text-xl font-bold font-mono text-white mb-2">{manifest.containerNumber}</p>
                <div className="flex gap-8">
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Tipo</p>
                    <p className="text-sm font-medium text-slate-300">{manifest.containerType}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500 uppercase">Número do Selo</p>
                    <p className="text-sm font-medium text-slate-300">{manifest.sealNumber}</p>
                  </div>
                </div>
              </div>
              <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center">
                <Anchor className="w-6 h-6 text-blue-500" />
              </div>
            </div>
          </Card>
          
          {manifest.notes && (
            <div className="mb-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Notas</h3>
              <Card className="bg-amber-500/10 border-amber-500/20 p-4">
                <p className="text-sm text-amber-200">{manifest.notes}</p>
              </Card>
            </div>
          )}
        </div>

        {/* Origin */}
        <div>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Origem</h3>
          <Card className="bg-slate-900 border-slate-800 overflow-hidden">
            <div className="p-4 border-b border-slate-800">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-base">{manifest.pickupLocation}</p>
                  <p className="text-sm text-slate-400 mt-1">{manifest.pickupAddress}</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <Clock className="w-4 h-4" />
                  <span>Agendado: {format(new Date(manifest.pickupTimeStart), 'MMM d, HH:mm')}</span>
                </div>
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="h-8 text-xs font-bold bg-blue-600/10 text-blue-500 hover:bg-blue-600/20 border-0"
                  onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(manifest.pickupAddress)}`, '_blank')}
                >
                  <Navigation className="w-3 h-3 mr-1" />
                  NAVEGAR
                </Button>
              </div>
            </div>
            
            <div className="p-4 flex items-center justify-between bg-slate-800/30">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                  <User className="w-4 h-4 text-slate-300" />
                </div>
                <div>
                  <p className="text-sm font-bold">{manifest.coordinatorName}</p>
                  <p className="text-xs text-slate-500">Coordenador do Terminal</p>
                </div>
              </div>
              <button className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center hover:bg-slate-700">
                <Phone className="w-4 h-4 text-blue-500" />
              </button>
            </div>

            <div className="p-4">
              <Button 
                className="w-full bg-blue-600 hover:bg-blue-500 font-bold text-base h-12"
                onClick={() => navigate(`/manifest/${manifest.trackingNumber}/checklist`)}
              >
                <MapPin className="w-5 h-5 mr-2" />
                CONFIRMAR CHEGADA
              </Button>
            </div>
          </Card>
        </div>

        {/* Destination */}
        <div>
           <div className="flex items-center gap-3 mb-3">
             <div className="w-4 h-4 rounded-sm bg-blue-600 flex items-center justify-center">
               <div className="w-2 h-1 border-l border-b border-white -rotate-45 mt-[-2px]"></div>
             </div>
             <h3 className="text-base font-bold">{manifest.deliveryLocation}</h3>
           </div>
           <p className="text-sm text-slate-400 pl-7 mb-4">{manifest.deliveryAddress}</p>
           
           <div className="pl-7 flex gap-2">
             <Button 
               size="sm" 
               variant="outline" 
               className="h-8 text-xs bg-slate-800 border-slate-700 text-slate-300"
               onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(manifest.deliveryAddress)}`, '_blank')}
             >
               <Navigation className="w-3 h-3 mr-1" />
               NAVEGAR
             </Button>
           </div>
        </div>

        {/* Documents */}
        <div>
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Documentos</h3>
          <div className="space-y-3">
            {documents.map((doc: any, i: number) => (
              <Card key={i} className="bg-slate-900 border-slate-800 p-4 flex items-center justify-between hover:bg-slate-800/50 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{doc.name}</p>
                    <p className="text-xs text-slate-500">{doc.type}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-600" />
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
