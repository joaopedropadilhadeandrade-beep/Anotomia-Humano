import { Box, PlayCircle, Edit3, BookOpen } from 'lucide-react';

export function Interactive() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Recursos Interativos
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600">
            Aprenda de forma dinâmica com nossos modelos 3D, quizzes e ferramentas de estudo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* 3D Model Placeholder */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
            <div className="h-64 bg-slate-900 flex items-center justify-center relative">
              <Box className="h-24 w-24 text-slate-700 animate-pulse" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-6">
                <span className="text-white font-bold text-xl">Modelo 3D do Corpo Humano</span>
              </div>
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <p className="text-slate-600 mb-6">
                Explore o corpo humano em 3D. Gire, dê zoom e clique nas partes para ver informações detalhadas.
              </p>
              <button className="mt-auto w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center">
                <PlayCircle className="mr-2 h-5 w-5" /> Iniciar Visualizador
              </button>
            </div>
          </div>

          {/* Quiz Placeholder */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
            <div className="h-64 bg-emerald-900 flex items-center justify-center relative">
              <BookOpen className="h-24 w-24 text-emerald-700 animate-pulse" />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent flex items-end p-6">
                <span className="text-white font-bold text-xl">Quiz de Conhecimentos</span>
              </div>
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <p className="text-slate-600 mb-6">
                Teste seus conhecimentos sobre anatomia com nossos quizzes interativos separados por sistema.
              </p>
              <button className="mt-auto w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition-colors flex items-center justify-center">
                <Edit3 className="mr-2 h-5 w-5" /> Começar Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
