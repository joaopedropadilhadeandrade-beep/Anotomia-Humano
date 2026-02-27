import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { systems } from '../data/anatomy';

export function Systems() {
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Sistemas do Corpo Humano
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600">
            Explore a complexidade e a beleza da anatomia humana através de seus sistemas interconectados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {systems.map((system) => (
            <Link
              key={system.id}
              to={`/systems/${system.id}`}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 flex flex-col"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={system.imageUrl}
                  alt={system.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                <h3 className="absolute bottom-4 left-6 text-2xl font-bold text-white">
                  {system.name}
                </h3>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <p className="text-slate-600 line-clamp-3 mb-6 flex-grow">
                  {system.description}
                </p>
                <div className="flex items-center text-blue-600 font-medium group-hover:text-blue-700 transition-colors mt-auto">
                  Estudar sistema <ArrowRight className="ml-2 h-5 w-5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
