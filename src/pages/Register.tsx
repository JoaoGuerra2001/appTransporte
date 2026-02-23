import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Camera, ChevronLeft, Mail, Phone, User, Lock, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/context/AuthContext';

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    license: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Falha no registo');
      }

      // Auto login after register
      login({ ...data, phone: formData.phone, license: formData.license, photoUrl: "https://i.pravatar.cc/150" });
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-white">
      <header className="flex items-center p-4 border-b border-slate-800">
        <Link to="/login" className="p-2 hover:bg-slate-800 rounded-full transition-colors">
          <ChevronLeft className="w-6 h-6" />
        </Link>
        <h1 className="ml-4 text-lg font-bold">Criar Conta</h1>
      </header>

      <main className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-md mx-auto flex flex-col gap-8">
          
          {/* Profile Photo Upload */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-slate-800 border-4 border-slate-800 overflow-hidden flex items-center justify-center">
                <User className="w-16 h-16 text-slate-600" />
              </div>
              <button className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center border-4 border-slate-950 shadow-lg">
                <Camera className="w-5 h-5 text-white" />
              </button>
            </div>
            <div className="text-center">
              <h2 className="text-lg font-bold">Foto de Perfil</h2>
              <p className="text-sm text-slate-400">Adicione uma foto para identificação</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Nome Completo</label>
              <div className="relative">
                <User className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                <Input 
                  name="fullName"
                  placeholder="João Silva" 
                  className="pl-10 bg-slate-900 border-slate-800 text-white placeholder:text-slate-600 focus-visible:ring-blue-600"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Endereço de Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                <Input 
                  name="email"
                  type="email"
                  placeholder="joao@transporte.com" 
                  className="pl-10 bg-slate-900 border-slate-800 text-white placeholder:text-slate-600 focus-visible:ring-blue-600"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Número de Telefone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                <Input 
                  name="phone"
                  type="tel"
                  placeholder="+351 910 000 000" 
                  className="pl-10 bg-slate-900 border-slate-800 text-white placeholder:text-slate-600 focus-visible:ring-blue-600"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Número da Carta de Condução</label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                <Input 
                  name="license"
                  placeholder="P-123456789" 
                  className="pl-10 bg-slate-900 border-slate-800 text-white placeholder:text-slate-600 focus-visible:ring-blue-600"
                  value={formData.license}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Palavra-passe</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 w-5 h-5 text-slate-500" />
                <Input 
                  name="password"
                  type="password"
                  placeholder="••••••••" 
                  className="pl-10 bg-slate-900 border-slate-800 text-white placeholder:text-slate-600 focus-visible:ring-blue-600"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="flex items-start gap-3 mt-2">
              <input type="checkbox" className="mt-1 rounded border-slate-700 bg-slate-800 text-blue-600 focus:ring-blue-500" required />
              <p className="text-sm text-slate-400">
                Ao registar-se, concorda com os nossos <a href="#" className="text-blue-400">Termos de Serviço</a> e <a href="#" className="text-blue-400">Política de Privacidade</a>.
              </p>
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <Button type="submit" className="w-full h-12 text-base bg-blue-600 hover:bg-blue-500 mt-4" disabled={loading}>
              {loading ? 'A Criar Conta...' : 'Criar Conta'}
            </Button>

            <p className="text-center text-slate-400 text-sm mt-4">
              Já tem conta? <Link to="/login" className="text-blue-400 hover:text-blue-300 font-medium">Entrar</Link>
            </p>
          </form>
        </div>
      </main>
    </div>
  );
}
