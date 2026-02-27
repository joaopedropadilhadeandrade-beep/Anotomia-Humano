import { Download, FileText, Users, GraduationCap } from 'lucide-react';

export function Educational() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Área Educacional
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600">
            Materiais de apoio, resumos e simulados para estudantes e professores.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Resumos em PDF */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="h-16 w-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-6">
              <Download className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Resumos em PDF</h3>
            <p className="text-slate-600 mb-6 flex-grow">
              Baixe materiais completos sobre cada sistema do corpo humano.
            </p>
            <button className="w-full py-2 px-4 bg-blue-50 text-blue-600 font-medium rounded-lg hover:bg-blue-100 transition-colors">
              Acessar Materiais
            </button>
          </div>

          {/* Simulados */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
              <FileText className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Simulados</h3>
            <p className="text-slate-600 mb-6 flex-grow">
              Pratique com questões de provas e vestibulares.
            </p>
            <button className="w-full py-2 px-4 bg-emerald-50 text-emerald-600 font-medium rounded-lg hover:bg-emerald-100 transition-colors">
              Fazer Simulado
            </button>
          </div>

          {/* Níveis de Ensino */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="h-16 w-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-6">
              <GraduationCap className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Por Nível</h3>
            <p className="text-slate-600 mb-6 flex-grow">
              Conteúdos adaptados para Fundamental, Médio e Superior.
            </p>
            <button className="w-full py-2 px-4 bg-purple-50 text-purple-600 font-medium rounded-lg hover:bg-purple-100 transition-colors">
              Escolher Nível
            </button>
          </div>

          {/* Espaço do Professor */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="h-16 w-16 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-6">
              <Users className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Professores</h3>
            <p className="text-slate-600 mb-6 flex-grow">
              Compartilhe atividades e crie turmas virtuais.
            </p>
            <button className="w-full py-2 px-4 bg-orange-50 text-orange-600 font-medium rounded-lg hover:bg-orange-100 transition-colors">
              Área do Professor
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
