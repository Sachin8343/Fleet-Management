'use client';
import { useEffect, useState } from 'react';

type Metric = { label: string; value: number };
export default function Dashboard(){
  const [metrics, setMetrics] = useState<Metric[]>([]);
  useEffect(()=>{ setMetrics([
    {label:'Active Vehicles', value:0},
    {label:'Open Work Orders', value:0},
    {label:'Inspections Today', value:0},
    {label:'PM Due (30 days)', value:0},
  ]) },[]);
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map(m=>(
        <div key={m.label} className="card p-5">
          <div className="text-sm text-neutral-500">{m.label}</div>
          <div className="text-3xl font-bold mt-1">{m.value}</div>
        </div>
      ))}
    </div>
  );
}
