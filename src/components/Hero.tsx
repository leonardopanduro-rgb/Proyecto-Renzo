import { Link } from 'react-router-dom';
import { ArrowRight, Download, Star, Users } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-dark-950 pt-20 pb-32 space-y-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary-900/20 via-dark-950 to-dark-950" />
      
      {/* Decorative dots */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #10b981 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      {/* Hero content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center" style={{ animation: 'fadeInUp 0.8s ease-out' }}>
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
          <span className="block mb-2">Plantillas de Excel</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
            Profesionales
          </span>
        </h1>
        
        <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl text-dark-300 mb-10">
          Ahorra horas de trabajo con nuestras plantillas listas para usar. 
          Diseñadas para negocios, finanzas personales y gestión de proyectos.
        </p>
        
        <div className="flex justify-center">
          <Link
            to="/plantillas"
            className="group inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-primary-500 rounded-xl transition-all duration-200 hover:bg-primary-600 hover:-translate-y-1 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
          >
            Explorar Plantillas
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Stats bar */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" style={{ animation: 'fadeInUp 0.8s ease-out 0.3s both' }}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-dark-900/50 backdrop-blur-sm rounded-2xl border border-dark-800 p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col items-center justify-center p-4">
            <div className="bg-dark-800 p-3 rounded-full mb-3 text-primary-400">
              <Star className="w-6 h-6" />
            </div>
            <p className="text-3xl font-bold text-white mb-1">9</p>
            <p className="text-sm text-dark-400 font-medium">Plantillas listas</p>
          </div>
          
          <div className="flex flex-col items-center justify-center p-4 sm:border-l sm:border-r border-dark-800">
            <div className="bg-dark-800 p-3 rounded-full mb-3 text-primary-400">
              <Download className="w-6 h-6" />
            </div>
            <p className="text-3xl font-bold text-white mb-1">10K+</p>
            <p className="text-sm text-dark-400 font-medium">Descargas</p>
          </div>
          
          <div className="flex flex-col items-center justify-center p-4">
            <div className="bg-dark-800 p-3 rounded-full mb-3 text-primary-400">
              <Users className="w-6 h-6" />
            </div>
            <p className="text-3xl font-bold text-white mb-1">100%</p>
            <p className="text-sm text-dark-400 font-medium">Gratis</p>
          </div>
        </div>
      </div>
    </div>
  );
}
