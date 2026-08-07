import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileX } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-950 text-dark-50 font-sans flex flex-col selection:bg-primary-500/30">
      <Navbar />
      
      <main className="flex-grow flex flex-col items-center justify-center px-4 text-center">
        <FileX className="w-24 h-24 text-dark-800 mb-8" />
        <h1 className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600 mb-4">
          404
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">
          Página no encontrada
        </h2>
        <p className="text-dark-400 max-w-md mb-8">
          La página que buscas no existe o fue movida.
        </p>
        
        <Link 
          to="/"
          className="flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-medium rounded-lg transition-colors shadow-lg shadow-primary-500/20"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Volver al Inicio</span>
        </Link>
      </main>
      
      <Footer />
    </div>
  );
};

export default NotFound;
