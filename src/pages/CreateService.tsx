import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CreateService() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    containerNumber: '',
    containerType: '',
    sealNumber: '',
    pickupLocation: '',
    deliveryLocation: '',
    clientName: '',
    notes: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await fetch('/api/manifests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased">
      <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-[480px] mx-auto bg-slate-50 dark:bg-slate-950">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center justify-center p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
          >
            <span className="material-symbols-outlined">arrow_back_ios</span>
          </button>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Novo Serviço de Transporte</h1>
          <div className="w-10"></div> {/* Spacer for centering */}
        </header>

        {/* Scrollable Form Content */}
        <main className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          {/* Section: Container Details */}
          <section className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1">Detalhes do Contentor</h2>
            <div className="space-y-4">
              <label className="block">
                <span className="block text-sm font-medium mb-1.5 ml-1 text-slate-700 dark:text-slate-300">Número do Contentor</span>
                <input 
                  name="containerNumber"
                  value={formData.containerNumber}
                  onChange={handleChange}
                  className="w-full h-14 px-4 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600" 
                  placeholder="ex: MSKU1234567" 
                  type="text"
                />
              </label>
              <label className="block">
                <span className="block text-sm font-medium mb-1.5 ml-1 text-slate-700 dark:text-slate-300">Tipo de Contentor</span>
                <div className="relative">
                  <select 
                    name="containerType"
                    value={formData.containerType}
                    onChange={handleChange}
                    className="w-full h-14 pl-4 pr-10 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl appearance-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  >
                    <option disabled value="">Selecionar tipo de equipamento</option>
                    <option value="20gp">20' General Purpose</option>
                    <option value="40gp">40' General Purpose</option>
                    <option value="40hc">40' High Cube</option>
                    <option value="20rf">20' Reefer</option>
                    <option value="40rf">40' Reefer</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                    <span className="material-symbols-outlined">expand_more</span>
                  </div>
                </div>
              </label>
              <label className="block">
                <span className="block text-sm font-medium mb-1.5 ml-1 text-slate-700 dark:text-slate-300">Número do Selo</span>
                <input 
                  name="sealNumber"
                  value={formData.sealNumber}
                  onChange={handleChange}
                  className="w-full h-14 px-4 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600" 
                  placeholder="ex: SEAL987654" 
                  type="text"
                />
              </label>
            </div>
          </section>

          {/* Section: Route Information */}
          <section className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1">Rota e Cliente</h2>
            <div className="space-y-4">
              <label className="block">
                <span className="block text-sm font-medium mb-1.5 ml-1 text-slate-700 dark:text-slate-300">Morada de Origem</span>
                <div className="relative group">
                  <input 
                    name="pickupLocation"
                    value={formData.pickupLocation}
                    onChange={handleChange}
                    className="w-full h-14 pl-4 pr-12 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600" 
                    placeholder="Local de recolha" 
                    type="text"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-blue-600">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                </div>
              </label>
              <label className="block">
                <span className="block text-sm font-medium mb-1.5 ml-1 text-slate-700 dark:text-slate-300">Morada de Destino</span>
                <div className="relative group">
                  <input 
                    name="deliveryLocation"
                    value={formData.deliveryLocation}
                    onChange={handleChange}
                    className="w-full h-14 pl-4 pr-12 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600" 
                    placeholder="Destino de entrega" 
                    type="text"
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-blue-600">
                    <span className="material-symbols-outlined">flag</span>
                  </div>
                </div>
              </label>
              <label className="block">
                <span className="block text-sm font-medium mb-1.5 ml-1 text-slate-700 dark:text-slate-300">Nome do Cliente</span>
                <input 
                  name="clientName"
                  value={formData.clientName}
                  onChange={handleChange}
                  className="w-full h-14 px-4 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600" 
                  placeholder="Empresa ou nome de contacto" 
                  type="text"
                />
              </label>
            </div>
          </section>

          {/* Section: Additional Info */}
          <section className="space-y-4 pb-12">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1">Informações Adicionais</h2>
            <label className="block">
              <span className="block text-sm font-medium mb-1.5 ml-1 text-slate-700 dark:text-slate-300">Notas <span className="text-xs font-normal opacity-60">(Opcional)</span></span>
              <textarea 
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                className="w-full p-4 bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 resize-none" 
                placeholder="Instruções específicas para este serviço..." 
                rows={4}
              ></textarea>
            </label>
          </section>
        </main>

        {/* Fixed Bottom Action Area */}
        <footer className="p-4 bg-slate-50/95 dark:bg-slate-950/95 border-t border-slate-200 dark:border-slate-800 pb-8">
          <button 
            onClick={handleSubmit}
            disabled={loading}
            className="w-full h-14 bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 transition-transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span>A criar...</span>
            ) : (
              <>
                <span className="material-symbols-outlined">check_circle</span>
                Criar Serviço
              </>
            )}
          </button>
        </footer>
      </div>
    </div>
  );
}
