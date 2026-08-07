import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FileSpreadsheet, Download, CheckCircle, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import TemplateCard from '../components/TemplateCard';
import DownloadButton from '../components/DownloadButton';
import Footer from '../components/Footer';
import { useTemplateBySlug, useRelatedTemplates } from '../hooks/useTemplates';

export default function TemplateDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const { template, loading, error } = useTemplateBySlug(slug || '');
  const { templates: relatedTemplates, loading: relatedLoading } = useRelatedTemplates(slug || '', 3);

  // Scroll to top when slug changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  // Navigate to 404 if template not found
  useEffect(() => {
    if (!loading && !error && !template) {
      navigate('/404', { replace: true });
    }
  }, [loading, error, template, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex flex-col">
        <Navbar />
        <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full animate-pulse">
          <div className="h-5 w-64 bg-dark-800 rounded mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="aspect-video bg-dark-800 rounded-2xl" />
            <div className="space-y-6">
              <div className="h-7 w-28 bg-dark-800 rounded-full" />
              <div className="h-10 w-3/4 bg-dark-800 rounded" />
              <div className="h-20 w-full bg-dark-800 rounded" />
              <div className="h-6 w-40 bg-dark-800 rounded" />
              <div className="h-14 w-full bg-dark-800 rounded-xl" />
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !template) {
    return (
      <div className="min-h-screen bg-dark-950 flex flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center px-4">
          <div className="text-center">
            <FileSpreadsheet className="w-16 h-16 text-dark-600 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-white mb-2">Plantilla no encontrada</h2>
            <p className="text-dark-400 mb-6">{error || 'La plantilla que buscas no existe.'}</p>
            <Link to="/plantillas" className="text-primary-400 hover:text-primary-300 font-medium">
              ← Volver a plantillas
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-950 flex flex-col">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm text-dark-400 mb-8 gap-1.5 flex-wrap">
          <Link to="/" className="hover:text-primary-400 transition-colors">Inicio</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <Link to="/plantillas" className="hover:text-primary-400 transition-colors">Plantillas</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <span className="text-dark-200 truncate">{template.title}</span>
        </nav>

        {/* Top section: Two columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* Left: Image preview */}
          <div className="bg-white border border-dark-800 rounded-2xl aspect-video overflow-hidden shadow-2xl shadow-black/20">
            <img
              src={template.image}
              alt={`Vista previa de ${template.title}`}
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Right: Info */}
          <div className="flex flex-col">
            <span className="inline-flex items-center px-3 py-1 bg-primary-500/10 text-primary-400 text-sm font-medium rounded-full w-fit mb-4">
              {template.category}
            </span>

            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
              {template.title}
            </h1>

            <p className="text-lg text-dark-300 mb-6 leading-relaxed">
              {template.description}
            </p>

            <div className="flex items-center gap-2 text-dark-400 mb-8">
              <Download className="w-5 h-5" />
              <span className="text-sm">{template.downloads.toLocaleString()} descargas</span>
            </div>

            <div className="mt-auto">
              <DownloadButton file={template.file} label="Descargar Plantilla" />
            </div>
          </div>
        </div>

        {/* Features + Description */}
        <div className="space-y-16 mb-16">
          {/* Features */}
          {template.features.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Características</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {template.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-dark-900 border border-dark-800 rounded-xl">
                    <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                    <span className="text-dark-200">{feature}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Long Description */}
          {template.longDescription && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Descripción detallada</h2>
              <div className="space-y-4 text-dark-300 leading-relaxed max-w-3xl">
                {template.longDescription.split('\n\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Related Templates */}
        {!relatedLoading && relatedTemplates.length > 0 && (
          <section className="pt-16 border-t border-dark-800">
            <h2 className="text-2xl font-bold text-white mb-8">Plantillas Relacionadas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedTemplates.map(t => (
                <TemplateCard key={t.id} template={t} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
