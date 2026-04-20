import React, { useMemo } from 'react';
import { useCarbon } from '../context/CarbonContext';
import CarbonChart from '../components/features/CarbonChart';
import EcoSwapCard from '../components/features/EcoSwapCard';

export default function Dashboard() {
  const { items, loading } = useCarbon();

  // Advanced Optimization: Calculate total carbon sum securely without re-rendering blindly
  const totalCarbon = useMemo(() => {
    return items.reduce((acc, item) => acc + item.co2, 0).toFixed(1);
  }, [items]);

  if (loading && items.length === 0) return <div className="animate-pulse space-y-4"><div className="h-40 bg-slate-200 rounded-2xl w-full"></div></div>;

  return (
    <div className="space-y-6 slide-in-from-bottom animate-in duration-500">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Status Hero */}
        <div className="glass-panel p-8 flex-1 flex flex-col justify-center">
          <h2 className="text-xl font-bold text-slate-800 mb-2">Total Carbon Footprint</h2>
          <div className="flex items-end gap-2">
            <span className="text-6xl font-black text-eco-dark">{totalCarbon}</span>
            <span className="text-xl text-slate-500 pb-2 font-medium">kg CO₂</span>
          </div>
          <p className="mt-4 text-slate-500 text-sm">
            That's approximately equivalent to driving <strong className="text-eco-primary">{(totalCarbon * 2.5).toFixed(0)} miles</strong> in an average car.
          </p>
        </div>

        {/* Chart Card */}
        <div className="glass-panel p-8 flex-1 md:flex-[2]">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Emissions by Category</h3>
          <CarbonChart items={items} />
        </div>
      </div>

      {/* List items with Swap Engine */}
      <div className="glass-panel p-8 mt-6">
         <h3 className="text-lg font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">Recent Grocery Items</h3>
         {items.length === 0 ? (
           <p className="text-slate-500">No items logged yet.</p>
         ) : (
           <div className="space-y-4">
             {items.map(item => (
               <div key={item.id} className="p-4 rounded-xl border border-slate-100 bg-white/50 hover:bg-white transition-colors">
                 <div className="flex justify-between items-center">
                   <div>
                     <p className="font-semibold text-slate-800">{item.name}</p>
                     <p className="text-sm text-slate-500">{item.amount} • {item.category}</p>
                   </div>
                   <div className="text-right">
                     <p className="font-bold text-eco-dark">{item.co2.toFixed(1)} kg</p>
                     <p className="text-xs text-slate-400">CO₂</p>
                   </div>
                 </div>
                 {/* ECO SWAP ENGINE WILL APPEAR HERE IF RELEVANT */}
                 <EcoSwapCard item={item} />
               </div>
             ))}
           </div>
         )}
      </div>
    </div>
  );
}
