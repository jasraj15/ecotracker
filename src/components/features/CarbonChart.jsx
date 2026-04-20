import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function CarbonChart({ items }) {
  // Advanced React Optimization: useMemo to calculate sums only when items change
  const data = useMemo(() => {
    const categoryTotals = items.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.co2;
      return acc;
    }, {});

    return Object.keys(categoryTotals).map(category => ({
      name: category,
      value: Number(categoryTotals[category].toFixed(1))
    })).sort((a,b) => b.value - a.value);
  }, [items]);

  const COLORS = ['#10b981', '#34d399', '#6ee7b7', '#a7f3d0'];

  if (data.length === 0) return <div className="p-8 text-center text-slate-500">No data available for chart.</div>;

  return (
    <div className="h-64 w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
          <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
          <Tooltip 
            cursor={{fill: '#f1f5f9'}} 
            contentStyle={{borderRadius: '0.75rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} 
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
