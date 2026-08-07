import React from 'react';
import { Link } from 'react-router-dom';
import { FileSpreadsheet, Sparkles } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 border-t border-dark-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="flex flex-col">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <FileSpreadsheet className="h-6 w-6 text-primary-500" />
              <span className="text-xl font-bold text-white tracking-tight">
                Excel<span className="text-primary-500">Templates</span>
              </span>
            </Link>
            <p className="text-dark-400 text-sm max-w-xs">
              Plantillas de Excel profesionales y gratuitas para simplificar tu trabajo y potenciar tus proyectos.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col">
            <h3 className="text-white font-semibold mb-4">Navegación</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-dark-400 hover:text-primary-400 transition-colors text-sm">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/plantillas" className="text-dark-400 hover:text-primary-400 transition-colors text-sm">
                  Explorar Plantillas
                </Link>
              </li>
            </ul>
          </div>

          {/* Catalog status */}
          <div className="flex flex-col">
            <h3 className="text-white font-semibold mb-4">Catálogo en crecimiento</h3>
            <div className="flex items-start gap-3 text-dark-400 text-sm">
              <Sparkles className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
              <p>Nuevas plantillas prácticas para finanzas, negocios, estudios y productividad.</p>
            </div>
          </div>
        </div>

        <div className="border-t border-dark-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-dark-400">
          <p>© {currentYear} ExcelTemplates. Todos los derechos reservados.</p>
          <p className="flex items-center">
            Hecho con <span className="text-red-500 mx-1">❤️</span> para la comunidad
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
