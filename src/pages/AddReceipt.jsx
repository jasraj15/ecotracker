import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCarbon } from '../context/CarbonContext';
import { FileText, Loader2, Info } from 'lucide-react';

export default function AddReceipt() {
  const [text, setText] = useState('');
  const { addItems, loading } = useCarbon();
  const navigate = useNavigate();

  const handleParse = async () => {
    if (!text.trim()) return;
    await addItems(text);
    navigate('/');
  };

  return (
    <div className="glass-panel p-8 max-w-3xl mx-auto slide-in-from-bottom animate-in duration-500">
      <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
        <div className="bg-eco-light/50 p-2 rounded-lg text-eco-primary">
          <FileText className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Scan Receipt</h2>
          <p className="text-sm text-slate-500">Paste your receipt text below to automatically calculate emissions. (AI Parsing Mock)</p>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-start gap-4 mb-6 text-sm text-blue-800">
        <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
        <p><strong>Demo Mode:</strong> Try pasting words like "Beef", "Cheese", "Tomatoes", or "Lentils" on separate lines to see the simulation work!</p>
      </div>

      <textarea 
        className="w-full h-48 p-4 rounded-xl border border-slate-200 bg-white/80 focus:bg-white focus:ring-2 focus:ring-eco-primary outline-none transition-all font-mono text-sm resize-none mb-6"
        placeholder="1x Ground Beef\n2x Milk\n1x Tomatoes..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="flex justify-end gap-4">
        <button 
          onClick={() => navigate('/')} 
          className="px-6 py-3 rounded-xl font-medium text-slate-600 hover:bg-slate-100 transition-colors"
        >
          Cancel
        </button>
        <button 
          onClick={handleParse} 
          disabled={loading || !text.trim()}
          className="px-6 py-3 bg-eco-primary hover:bg-eco-secondary text-white font-medium rounded-xl transition-colors disabled:opacity-70 flex items-center min-w-[140px] justify-center"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Parse Receipt'}
        </button>
      </div>
    </div>
  );
}
