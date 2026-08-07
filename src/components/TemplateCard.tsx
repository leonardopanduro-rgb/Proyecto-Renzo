import React from 'react';
import { Link } from 'react-router-dom';
import { Download, Star } from 'lucide-react';
import type { Template } from '../types/template';

interface TemplateCardProps {
  template: Template;
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template }) => {
  return (
    <Link to={`/plantillas/${template.slug}`} className="block group">
      <div className="bg-dark-900 rounded-2xl border border-dark-800 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-500/10 hover:border-primary-500/30 flex flex-col h-full">
        <div className="relative aspect-video bg-dark-800 overflow-hidden">
          <img
            src={template.image}
            alt={`Vista previa de ${template.title}`}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950/35 via-transparent to-transparent" />
          
          <div className="absolute top-3 right-3 bg-dark-900/80 backdrop-blur-sm border border-dark-700 text-xs font-medium px-2 py-1 rounded-full text-dark-200">
            {template.category}
          </div>
        </div>

        {/* Content Area */}
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1 group-hover:text-primary-400 transition-colors">
            {template.title}
          </h3>
          <p className="text-dark-400 text-sm mb-4 line-clamp-2 flex-grow">
            {template.description}
          </p>
          
          {/* Footer Area */}
          <div className="flex items-center justify-between pt-4 border-t border-dark-800 mt-auto">
            <div className="flex items-center text-dark-400 text-sm">
              <Download className="w-4 h-4 mr-1.5" />
              <span>{template.downloads ? template.downloads.toLocaleString() : '0'}</span>
            </div>
            
            {template.featured && (
              <div className="flex items-center text-yellow-500 text-xs font-medium">
                <Star className="w-3 h-3 mr-1 fill-yellow-500" />
                <span>Destacada</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default TemplateCard;
