import { useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import SignatureCanvas from 'react-signature-canvas';
import { ChevronLeft, MapPin, User, FileText, CheckCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

export default function ProofOfDelivery() {
  const { id } = useParams();
  const navigate = useNavigate();
  const sigCanvas = useRef<SignatureCanvas>(null);
  const [formData, setFormData] = useState({
    recipientName: '',
    idNumber: '',
    observations: '',
  });
  const [loading, setLoading] = useState(false);

  const clearSignature = () => {
    sigCanvas.current?.clear();
  };

  const handleSubmit = async () => {
    if (sigCanvas.current?.isEmpty()) {
      alert('Por favor, forneça uma assinatura');
      return;
    }

    setLoading(true);
    try {
      // Use toDataURL directly instead of getTrimmedCanvas() to avoid dependency issues
      const signature = sigCanvas.current?.toDataURL('image/png');
      
      await fetch(`/api/manifests/${id}/delivery`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, signature }),
      });

      navigate('/dashboard');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 p-4 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-800 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="text-center">
          <h1 className="text-base font-bold">Comprovativo de Entrega</h1>
          <p className="text-xs text-slate-400 font-mono">SERVIÇO #{id}</p>
        </div>
        <div className="w-10"></div>
      </header>

      <main className="flex-1 p-4 pb-32 space-y-6 overflow-y-auto">
        {/* Security Verification */}
        <Card className="bg-slate-900 border-slate-800 p-4">
          <div className="flex items-center gap-2 mb-3 text-blue-500">
            <MapPin className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider">Verificação de Segurança</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold">Carimbo de Data/Hora</p>
              <p className="text-sm font-mono text-slate-300 mt-1">{new Date().toLocaleString('pt-PT')}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold">Coordenadas GPS</p>
              <p className="text-sm font-mono text-slate-300 mt-1">34.0522° N, 118.2437° W</p>
            </div>
          </div>
        </Card>

        {/* Form */}
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Nome Completo do Destinatário</label>
            <Input 
              placeholder="Introduza o nome conforme consta na identificação" 
              className="bg-slate-900 border-slate-800 text-white placeholder:text-slate-600 focus-visible:ring-blue-600"
              value={formData.recipientName}
              onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Número de Identificação (Opcional)</label>
            <Input 
              placeholder="Carta de Condução ou CC" 
              className="bg-slate-900 border-slate-800 text-white placeholder:text-slate-600 focus-visible:ring-blue-600"
              value={formData.idNumber}
              onChange={(e) => setFormData({ ...formData, idNumber: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Observações</label>
            <textarea 
              className="flex min-h-[100px] w-full rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-sm ring-offset-slate-950 placeholder:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-white"
              placeholder="Notas sobre o estado da carga, etc."
              value={formData.observations}
              onChange={(e) => setFormData({ ...formData, observations: e.target.value })}
            />
          </div>
        </div>

        {/* Signature */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-slate-300">Assinatura Digital</label>
            <button 
              onClick={clearSignature}
              className="text-xs font-bold text-blue-500 flex items-center gap-1 hover:text-blue-400"
            >
              <RefreshCw className="w-3 h-3" />
              LIMPAR
            </button>
          </div>
          
          <div className="relative h-64 rounded-xl border-2 border-dashed border-slate-700 bg-slate-900 overflow-hidden">
            <SignatureCanvas 
              ref={sigCanvas}
              penColor="white"
              canvasProps={{ className: 'absolute inset-0 w-full h-full' }}
            />
            <div className="absolute inset-x-8 bottom-8 border-b border-slate-700 pointer-events-none"></div>
            <p className="absolute bottom-4 left-0 right-0 text-center text-[10px] text-slate-500 font-bold uppercase pointer-events-none">Linha de Assinatura</p>
            
            {/* Placeholder Icon */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
              <FileText className="w-24 h-24 text-slate-500" />
            </div>
          </div>
          
          <p className="text-[10px] text-slate-500 text-center italic mt-2">
            Ao assinar, confirma a receção da carga listada em boas condições e concorda com os termos do contrato de entrega.
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-slate-950 border-t border-slate-800 shadow-[0_-4px_20px_rgba(0,0,0,0.3)] z-20">
        <div className="flex gap-3 max-w-md mx-auto">
          <Button 
            variant="outline" 
            className="flex-1 h-12 bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
            onClick={() => navigate(-1)}
          >
            Cancelar
          </Button>
          <Button 
            className="flex-[2] h-12 bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20 font-bold"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'A submeter...' : (
              <>
                <CheckCircle className="w-5 h-5 mr-2" />
                Confirmar Entrega
              </>
            )}
          </Button>
        </div>
      </footer>
    </div>
  );
}
