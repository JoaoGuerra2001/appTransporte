import { FileText, Download, Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

const documents = [
  { id: 1, name: 'Diretrizes_Seguranca_2024.pdf', type: 'Política', size: '2.4 MB', date: '10 Jan, 2024' },
  { id: 2, name: 'Formulario_Inspecao_Veiculo.pdf', type: 'Formulário', size: '1.1 MB', date: '12 Jan, 2024' },
  { id: 3, name: 'Certificado_Seguro.pdf', type: 'Legal', size: '850 KB', date: '05 Dez, 2023' },
  { id: 4, name: 'Manual_Motorista_v2.pdf', type: 'Manual', size: '5.6 MB', date: '20 Nov, 2023' },
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-50 p-4 pb-24">
      <header className="mb-6">
        <h1 className="text-2xl font-bold mb-1">Documentos</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Aceda a ficheiros e formulários importantes</p>
      </header>

      <div className="space-y-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
            <Input placeholder="Pesquisar documentos..." className="pl-10 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800" />
          </div>
          <button className="w-12 h-12 flex items-center justify-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl">
            <Filter className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="space-y-3">
          {documents.map((doc) => (
            <Card key={doc.id} className="p-4 flex items-center justify-between bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm truncate max-w-[180px]">{doc.name}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{doc.type} • {doc.size}</p>
                </div>
              </div>
              <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                <Download className="w-5 h-5 text-slate-400" />
              </button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
