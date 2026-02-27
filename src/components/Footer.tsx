import { Activity } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="h-8 w-8 text-emerald-400" />
              <span className="font-bold text-xl text-white">Anatomia Humana</span>
            </div>
            <p className="text-slate-400 max-w-md">
              Plataforma educacional desenvolvida para estudantes, professores e qualquer pessoa interessada em aprender sobre o corpo humano de forma clara, visual e interativa.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li><a href="/home" className="hover:text-emerald-400 transition-colors">Início</a></li>
              <li><a href="/systems" className="hover:text-emerald-400 transition-colors">Sistemas do Corpo</a></li>
              <li><a href="/interactive" className="hover:text-emerald-400 transition-colors">Recursos Interativos</a></li>
              <li><a href="/educational" className="hover:text-emerald-400 transition-colors">Área Educacional</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Público-Alvo</h3>
            <ul className="space-y-2">
              <li><span className="text-slate-400">Estudantes (Fundamental e Médio)</span></li>
              <li><span className="text-slate-400">Estudantes da Área da Saúde</span></li>
              <li><span className="text-slate-400">Professores</span></li>
              <li><span className="text-slate-400">Curiosos e Entusiastas</span></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Anatomia Humana. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
