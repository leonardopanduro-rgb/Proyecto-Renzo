import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileSpreadsheet, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full bg-dark-900/80 backdrop-blur-md border-b border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" onClick={closeMenu} className="flex items-center gap-2 group">
              <FileSpreadsheet className="h-8 w-8 text-primary-500 group-hover:scale-110 transition-transform" />
              <span className="text-xl font-bold text-white tracking-tight">
                Excel<span className="text-primary-500">Templates</span>
              </span>
            </Link>
          </div>
          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'border-primary-500 text-white' 
                  : 'border-transparent text-dark-300 hover:text-white hover:border-dark-600'
              }`}
            >
              Inicio
            </Link>
            <Link
              to="/plantillas"
              className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors ${
                isActive('/plantillas') 
                  ? 'border-primary-500 text-white' 
                  : 'border-transparent text-dark-300 hover:text-white hover:border-dark-600'
              }`}
            >
              Plantillas
            </Link>
          </div>
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-dark-300 hover:text-white hover:bg-dark-800 focus:outline-none transition-colors"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              <span className="sr-only">Abrir menú principal</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div id="mobile-navigation" className="md:hidden bg-dark-900 border-b border-dark-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              onClick={closeMenu}
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive('/') 
                  ? 'bg-dark-800 text-primary-500' 
                  : 'text-dark-300 hover:bg-dark-800 hover:text-white'
              }`}
            >
              Inicio
            </Link>
            <Link
              to="/plantillas"
              onClick={closeMenu}
              className={`block px-3 py-2 rounded-md text-base font-medium ${
                isActive('/plantillas') 
                  ? 'bg-dark-800 text-primary-500' 
                  : 'text-dark-300 hover:bg-dark-800 hover:text-white'
              }`}
            >
              Plantillas
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
