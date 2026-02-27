import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Info, List, Activity, Lightbulb } from 'lucide-react';
import { systems } from '../data/anatomy';

export function SystemDetail() {
  const { id } = useParams<{ id: string }>();
  const system = systems.find(s => s.id === id);

  if (!system) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900">Sistema não encontrado</h2>
          <Link to="/systems" className="mt-4 text-blue-600 hover:underline inline-flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" /> Voltar para sistemas
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Hero Section */}
      <div className="relative bg-slate-900 text-white h-96 overflow-hidden">
        <img
          src={system.imageUrl}
          alt={system.name}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-end pb-12">
          <Link to="/systems" className="inline-flex items-center text-slate-300 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="mr-2 h-5 w-5" /> Voltar
          </Link>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            {system.name}
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl">
            {system.description}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Functions */}
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <Activity className="h-8 w-8 text-emerald-500" />
                <h2 className="text-2xl font-bold text-slate-900">Principais Funções</h2>
              </div>
              <ul className="space-y-4">
                {system.functions.map((func, index) => (
                  <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 h-6 w-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-slate-700 text-lg">{func}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Organs List */}
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <List className="h-8 w-8 text-blue-500" />
                <h2 className="text-2xl font-bold text-slate-900">Órgãos e Estruturas</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {system.organs.map((organ) => (
                  <Link
                    key={organ.id}
                    to={`/organs/${organ.id}`}
                    className="group flex flex-col bg-slate-50 rounded-xl border border-slate-200 hover:border-blue-500 hover:shadow-md transition-all overflow-hidden"
                  >
                    <div className="h-32 w-full overflow-hidden">
                      <img
                        src={organ.imageUrl}
                        alt={organ.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {organ.name}
                      </h3>
                      <p className="text-sm text-slate-500 mt-1 line-clamp-2">
                        {organ.function}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Curiosities */}
            <section className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
              <div className="flex items-center gap-3 mb-4">
                <Lightbulb className="h-6 w-6 text-blue-600" />
                <h3 className="text-xl font-bold text-blue-900">Curiosidades</h3>
              </div>
              <ul className="space-y-4">
                {system.curiosities.map((curiosity, index) => (
                  <li key={index} className="text-blue-800 text-sm leading-relaxed">
                    • {curiosity}
                  </li>
                ))}
              </ul>
            </section>

            {/* Study Modes */}
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 mb-4">
                <Info className="h-6 w-6 text-slate-600" />
                <h3 className="text-xl font-bold text-slate-900">Modos de Estudo</h3>
              </div>
              <div className="space-y-3">
                <button className="w-full text-left px-4 py-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors">
                  <span className="block font-semibold text-slate-900">Estudo Rápido</span>
                  <span className="text-sm text-slate-500">Resumos em tópicos</span>
                </button>
                <button className="w-full text-left px-4 py-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors">
                  <span className="block font-semibold text-slate-900">Detalhado</span>
                  <span className="text-sm text-slate-500">Explicações completas</span>
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
