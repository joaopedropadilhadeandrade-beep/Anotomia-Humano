import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Activity, List, AlertTriangle } from 'lucide-react';
import { allOrgans, systems } from '../data/anatomy';

export function OrganDetail() {
  const { id } = useParams<{ id: string }>();
  const organ = allOrgans.find(o => o.id === id);

  if (!organ) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900">Órgão não encontrado</h2>
          <Link to="/systems" className="mt-4 text-blue-600 hover:underline inline-flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" /> Voltar para sistemas
          </Link>
        </div>
      </div>
    );
  }

  const system = systems.find(s => s.id === organ.systemId);

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Hero Section */}
      <div className="relative bg-slate-900 text-white h-80 overflow-hidden">
        <img
          src={organ.imageUrl}
          alt={organ.name}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-end pb-12">
          <Link to={`/systems/${organ.systemId}`} className="inline-flex items-center text-slate-300 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="mr-2 h-5 w-5" /> Voltar para {system?.name}
          </Link>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">
            {organ.name}
          </h1>
          <div className="flex items-center text-emerald-400 font-medium">
            <MapPin className="mr-2 h-5 w-5" />
            {organ.location}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Function */}
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <Activity className="h-8 w-8 text-blue-500" />
                <h2 className="text-2xl font-bold text-slate-900">Função Principal</h2>
              </div>
              <p className="text-lg text-slate-700 leading-relaxed">
                {organ.function}
              </p>
            </section>

            {/* Characteristics */}
            <section className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center gap-3 mb-6">
                <List className="h-8 w-8 text-emerald-500" />
                <h2 className="text-2xl font-bold text-slate-900">Características</h2>
              </div>
              <ul className="space-y-4">
                {organ.characteristics.map((char, index) => (
                  <li key={index} className="flex items-start">
                    <span className="flex-shrink-0 h-2 w-2 rounded-full bg-emerald-400 mt-2 mr-4" />
                    <span className="text-slate-700 text-lg">{char}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Diseases */}
            {organ.diseases.length > 0 && (
              <section className="bg-red-50 p-6 rounded-2xl border border-red-100">
                <div className="flex items-center gap-3 mb-6">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                  <h3 className="text-xl font-bold text-red-900">Doenças Relacionadas</h3>
                </div>
                <div className="space-y-6">
                  {organ.diseases.map((disease, index) => (
                    <div key={index} className="bg-white p-4 rounded-xl shadow-sm border border-red-100">
                      <h4 className="font-bold text-red-800 mb-2">{disease.name}</h4>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {disease.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Quick Navigation */}
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Outros órgãos do sistema</h3>
              <div className="space-y-3">
                {system?.organs.filter(o => o.id !== organ.id).map(otherOrgan => (
                  <Link
                    key={otherOrgan.id}
                    to={`/organs/${otherOrgan.id}`}
                    className="block px-4 py-3 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors"
                  >
                    <span className="block font-semibold text-slate-900">{otherOrgan.name}</span>
                  </Link>
                ))}
                {system?.organs.length === 1 && (
                  <p className="text-sm text-slate-500 italic">Nenhum outro órgão cadastrado neste sistema.</p>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
