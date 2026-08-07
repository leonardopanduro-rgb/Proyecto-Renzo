import React from 'react';
import { CATEGORIES } from '../types/template';

interface CategoryFilterProps {
  selected: string | null;
  onSelect: (category: string | null) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ selected, onSelect }) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x">
      <button
        onClick={() => onSelect(null)}
        className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors snap-start ${
          selected === null
            ? 'bg-primary-500 text-white shadow-md shadow-primary-500/20'
            : 'bg-dark-800 text-dark-300 hover:bg-dark-700 hover:text-white'
        }`}
      >
        Todas
      </button>
      
      {CATEGORIES.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors snap-start ${
            selected === category
              ? 'bg-primary-500 text-white shadow-md shadow-primary-500/20'
              : 'bg-dark-800 text-dark-300 hover:bg-dark-700 hover:text-white'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
