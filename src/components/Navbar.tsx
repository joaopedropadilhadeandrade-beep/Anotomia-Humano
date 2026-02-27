import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, X, Activity } from 'lucide-react';
import React, { useState } from 'react';
import { allOrgans } from '../data/anatomy';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<typeof allOrgans>([]);
  const navigate = useNavigate();

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (query.length > 2) {
      const results = allOrgans.filter(o => 
        o.name.toLowerCase().includes(query.toLowerCase()) ||
        o.location.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  };

  const handleResultClick = (id: string) => {
    setSearchQuery('');
    setSearchResults([]);
    navigate(`/organs/${id}`);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/home" className="flex items-center gap-2">
              <Activity className="h-8 w-8 text-blue-600" />
              <span className="font-bold text-xl text-slate-800">Anatomia Humana</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/home" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Início</Link>
            <Link to="/systems" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Sistemas</Link>
            <Link to="/interactive" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Interativo</Link>
            <Link to="/educational" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Educacional</Link>
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-full leading-5 bg-slate-50 placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-all"
                placeholder="Buscar (ex: coração, fêmur)"
                value={searchQuery}
                onChange={handleSearch}
              />
              {searchResults.length > 0 && (
                <div className="absolute mt-1 w-full bg-white shadow-lg rounded-md py-1 z-50 border border-slate-200">
                  {searchResults.map(result => (
                    <button
                      key={result.id}
                      className="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                      onClick={() => handleResultClick(result.id)}
                    >
                      {result.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link to="/profile" className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors">
              <span className="font-bold text-sm">JS</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
            >
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/home" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50">Início</Link>
            <Link to="/systems" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50">Sistemas</Link>
            <Link to="/interactive" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50">Interativo</Link>
            <Link to="/educational" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50">Educacional</Link>
            <Link to="/profile" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50">Minha Conta</Link>
            <div className="px-3 py-2">
              <input
                type="text"
                className="block w-full pl-3 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-slate-50 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Buscar..."
                value={searchQuery}
                onChange={handleSearch}
              />
              {searchResults.length > 0 && (
                <div className="mt-1 w-full bg-white shadow-lg rounded-md py-1 border border-slate-200">
                  {searchResults.map(result => (
                    <button
                      key={result.id}
                      className="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                      onClick={() => {
                        handleResultClick(result.id);
                        setIsOpen(false);
                      }}
                    >
                      {result.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
