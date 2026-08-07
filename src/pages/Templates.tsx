import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import TemplateCard from '../components/TemplateCard';
import Footer from '../components/Footer';
import { useTemplates } from '../hooks/useTemplates';
import { CATEGORIES } from '../types/template';

const Templates: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('categoria');
  
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(
    initialCategory && CATEGORIES.includes(initialCategory as any) ? initialCategory : null
  );

  const { templates, loading, error } = useTemplates();

  const filteredTemplates = useMemo(() => {
    return templates.filter(template => {
      const matchesSearch = 
        template.title.toLowerCase().includes(query.toLowerCase()) || 
        template.description.toLowerCase().includes(query.toLowerCase()) ||
        template.category.toLowerCase().includes(query.toLowerCase());
      
      const matchesCategory = category ? template.category === category : true;
      
      return matchesSearch && matchesCategory;
    });
  }, [templates, query, category]);

  return (
    <div className="min-h-screen bg-dark-950 text-dark-50 font-sans selection:bg-primary-500/30 flex flex-col">
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Plantillas</h1>
          <p className="text-dark-300">
            {loading ? 'Cargando...' : `${filteredTemplates.length} resultado${filteredTemplates.length === 1 ? '' : 's'}`}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 mb-10 items-start md:items-center">
          <div className="w-full md:w-96">
            <SearchBar value={query} onChange={setQuery} placeholder="Buscar plantillas..." />
          </div>
          <div className="w-full md:w-auto">
            <CategoryFilter selected={category} onSelect={setCategory} />
          </div>
        </div>

        {error ? (
          <div className="text-red-400 bg-red-900/20 p-4 rounded-lg">{error}</div>
        ) : loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse bg-dark-900 border border-dark-800 rounded-xl h-80"></div>
            ))}
          </div>
        ) : filteredTemplates.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-dark-900/50 rounded-2xl border border-dark-800 border-dashed">
            <SearchX className="w-16 h-16 text-dark-500 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No se encontraron plantillas</h3>
            <p className="text-dark-400">Intenta con otros términos de búsqueda o cambia la categoría.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map(template => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Templates;
