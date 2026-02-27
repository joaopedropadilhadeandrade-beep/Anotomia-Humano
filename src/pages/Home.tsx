import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Brain, Activity, Heart, Search } from 'lucide-react';
import { systems } from '../data/anatomy';

export function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2000"
            alt="Corpo Humano"
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              Explore o <span className="text-emerald-400">Corpo Humano</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed">
              Uma plataforma educacional interativa para estudantes, professores e curiosos. Descubra como os sistemas do corpo funcionam em harmonia.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/systems"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-slate-900 bg-emerald-400 hover:bg-emerald-500 transition-colors shadow-lg"
              >
                Começar a Estudar
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/interactive"
                className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 text-base font-medium rounded-md text-white hover:bg-slate-800 transition-colors"
              >
                Modelo 3D Interativo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Systems */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Sistemas do Corpo Humano</h2>
            <p className="mt-4 text-lg text-slate-600">Acesse rapidamente os principais sistemas para estudo detalhado.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {systems.slice(0, 6).map((system) => (
              <Link
                key={system.id}
                to={`/systems/${system.id}`}
                className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 flex flex-col h-full"
              >
                <div className="aspect-w-16 aspect-h-9 w-full h-48 overflow-hidden">
                  <img
                    src={system.imageUrl}
                    alt={system.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {system.name}
                  </h3>
                  <p className="text-slate-600 line-clamp-3 mb-4 flex-grow">
                    {system.description}
                  </p>
                  <div className="flex items-center text-blue-600 font-medium mt-auto">
                    Explorar sistema <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link
              to="/systems"
              className="inline-flex items-center justify-center px-6 py-3 border border-blue-600 text-base font-medium rounded-md text-blue-600 hover:bg-blue-50 transition-colors"
            >
              Ver todos os sistemas
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Conteúdo Confiável</h3>
              <p className="text-slate-600">
                Materiais revisados e organizados para facilitar o aprendizado em todos os níveis educacionais.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
              <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                <Brain className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Recursos Interativos</h3>
              <p className="text-slate-600">
                Quizzes, modelos 3D e simulados para testar seus conhecimentos de forma dinâmica.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center">
              <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Activity className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Estudo Direcionado</h3>
              <p className="text-slate-600">
                Modos de estudo rápido ou detalhado, adaptando-se à sua necessidade e tempo disponível.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
