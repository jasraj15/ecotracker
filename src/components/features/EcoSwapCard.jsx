import React from 'react';
import { ArrowRight, AlertTriangle } from 'lucide-react';

const swapDB = {
  'Beef': { alt: 'Lentils', saved: 26.1 },
  'Cheese': { alt: 'Nutritional Yeast', saved: 15.0 },
  'Pork': { alt: 'Tofu', saved: 10.1 }
};

export default function EcoSwapCard({ item }) {
  const suggestion = swapDB[item.name];

  if (!suggestion) return null;

  return (
    <div className="mt-2 bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-xl border border-orange-200 shadow-sm animate-in fade-in slide-in-from-bottom flex items-start gap-4">
      <div className="bg-orange-200 p-2 rounded-full mt-1">
         <AlertTriangle className="w-5 h-5 text-orange-600" />
      </div>
      <div>
        <h4 className="font-semibold text-orange-900">High Emission Alert: {item.name}</h4>
        <p className="text-orange-800 text-sm mt-1">
          Swap your {item.name.toLowerCase()} for <strong className="text-eco-dark">{suggestion.alt}</strong> to save <strong>{suggestion.saved}kg CO₂</strong>.
        </p>
        <button 
          onClick={() => window.open(`https://www.google.com/search?q=${suggestion.alt}+recipe`, '_blank')}
          className="mt-3 flex items-center text-sm font-medium text-orange-700 hover:text-orange-900 transition-colors"
        >
          View Recipe <ArrowRight className="w-4 h-4 ml-1" />
        </button>
      </div>
    </div>
  );
}
