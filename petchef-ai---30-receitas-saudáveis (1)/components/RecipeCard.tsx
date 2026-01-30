
import React from 'react';
import { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow group">
      <div className="h-48 bg-emerald-50 flex items-center justify-center">
        <span className="text-4xl">🐾</span>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
            {recipe.category}
          </span>
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-emerald-600 transition-colors">
          {recipe.name}
        </h3>
        <p className="text-slate-600 text-sm mb-4 line-clamp-2 font-normal">
          {recipe.description}
        </p>
        <div className="border-t border-slate-50 pt-4">
          <p className="text-xs font-bold text-slate-400">BENEFÍCIO:</p>
          <p className="text-sm text-emerald-700 italic font-bold">{recipe.benefit}</p>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
