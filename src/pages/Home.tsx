import { Link } from 'react-router-dom';
import { Star, DollarSign, Briefcase, GraduationCap, Target, ArrowRight, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import TemplateCard from '../components/TemplateCard';
import Footer from '../components/Footer';
import { useFeaturedTemplates } from '../hooks/useTemplates';

const categoryCards = [
  { name: 'Finanzas', icon: DollarSign, gradient: 'from-emerald-500/20 to-emerald-600/5', iconColor: 'text-emerald-400', desc: 'Controla tus ingresos, gastos y presupuestos' },
  { name: 'Negocios', icon: Briefcase, gradient: 'from-blue-500/20 to-blue-600/5', iconColor: 'text-blue-400', desc: 'Inventario, ventas y proveedores' },
  { name: 'Estudios', icon: GraduationCap, gradient: 'from-purple-500/20 to-purple-600/5', iconColor: 'text-purple-400', desc: 'Horarios, notas y planificación académica' },
  { name: 'Productividad', icon: Target, gradient: 'from-amber-500/20 to-amber-600/5', iconColor: 'text-amber-400', desc: 'Proyectos, tareas y objetivos' },
];

function SkeletonCard() {
  return (
    <div className="bg-dark-900 rounded-2xl border border-dark-800 overflow-hidden animate-pulse">
      <div className="aspect-video bg-dark-800" />
      <div className="p-5 space-y-3">
        <div className="h-5 bg-dark-800 rounded w-3/4" />
        <div className="h-4 bg-dark-800 rounded w-full" />
        <div className="h-4 bg-dark-800 rounded w-1/2" />
        <div className="flex justify-between pt-3 border-t border-dark-800">
          <div className="h-4 bg-dark-800 rounded w-16" />
          <div className="h-4 bg-dark-800 rounded w-20" />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { templates: featured, loading } = useFeaturedTemplates();

  return (
    <>
      <Navbar />
      <Hero />

      {/* Featured Templates */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-primary-500/10 p-2.5 rounded-xl">
              <Star className="w-6 h-6 text-primary-400" />
            </div>
            <h2 className="text-3xl font-bold text-white">Plantillas Destacadas</h2>
          </div>
          <p className="text-dark-400 mb-10 ml-14">Las más descargadas por nuestra comunidad</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading
              ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
              : featured.map((t) => <TemplateCard key={t.id} template={t} />)
            }
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-primary-500/10 p-2.5 rounded-xl">
              <Sparkles className="w-6 h-6 text-primary-400" />
            </div>
            <h2 className="text-3xl font-bold text-white">Explora por Categoría</h2>
          </div>
          <p className="text-dark-400 mb-10 ml-14">Encuentra exactamente lo que necesitas</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoryCards.map((cat) => (
              <Link
                key={cat.name}
                to={`/plantillas?categoria=${cat.name}`}
                className="group bg-dark-900 rounded-2xl border border-dark-800 p-6 hover:border-primary-500/30 hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/5"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <cat.icon className={`w-7 h-7 ${cat.iconColor}`} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-primary-400 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-dark-400 text-sm">
                  {cat.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-dark-900 to-dark-950 rounded-3xl border border-dark-800 p-12 md:p-16 text-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-primary-500/10 via-transparent to-transparent" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">¿Listo para empezar?</h2>
              <p className="text-dark-300 text-lg mb-10 max-w-2xl mx-auto">
                Explora nuestro catálogo completo de plantillas profesionales y encuentra la herramienta perfecta para tus proyectos.
              </p>
              <Link
                to="/plantillas"
                className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
              >
                Ver todas las plantillas
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
