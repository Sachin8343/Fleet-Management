'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

type Repair = {
  id?: number;
  vehicle_id: string;
  reported_date: string;
  work_date?: string | null;
  reported_by?: string | null;
  performed_by?: string | null;
  work_type?: string | null;
  description?: string | null;
  parts_used?: string | null;
  labour_hours?: number | null;
  cost?: number | null;
  status?: 'Open'|'Closed'|null;
  next_due_km?: number | null;
  next_due_date?: string | null;
};

export default function RepairsPage(){
  const [repairs,setRepairs]=useState<Repair[]>([]);
  const [vehicles,setVehicles]=useState<{vehicle_id:string}[]>([]);
  const [newR,setNewR]=useState<Repair>({
    vehicle_id: '',
    reported_date: new Date().toISOString().slice(0,10),
    status: 'Open'
  });

  const load = async ()=>{
    const v = await supabase.from('vehicles').select('vehicle_id').eq('active', true).order('vehicle_id');
    if(!v.error && v.data) setVehicles(v.data);
    const r = await supabase.from('repairs').select('*').order('reported_date',{ascending:false}).limit(100);
    if(!r.error && r.data) setRepairs(r.data as Repair[]);
  };
  useEffect(()=>{ load(); },[]);

  const add = async ()=>{
    if(!newR.vehicle_id) return;
    const {error} = await supabase.from('repairs').insert([newR]);
    if(!error){ setNewR({...newR, vehicle_id:''}); load(); }
  };

  return (
    <div className="grid gap-6">
      <div className="card p-5">
        <h2 className="text-xl font-semibold mb-3">New Repair / Work Order</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <select className="input" value={newR.vehicle_id} onChange={e=>setNewR({...newR, vehicle_id:e.target.value})}>
            <option value="">Select Vehicle</option>
            {vehicles.map(v=><option key={v.vehicle_id} value={v.vehicle_id}>{v.vehicle_id}</option>)}
          </select>
          <input className="input" type="date" value={newR.reported_date} onChange={e=>setNewR({...newR, reported_date:e.target.value})} />
          <input className="input" placeholder="Work Type (Oil_Change, Brake_Service...)" value={newR.work_type||''} onChange={e=>setNewR({...newR, work_type:e.target.value})} />
          <input className="input" placeholder="Reported By" value={newR.reported_by||''} onChange={e=>setNewR({...newR, reported_by:e.target.value})} />
          <input className="input" placeholder="Performed By" value={newR.performed_by||''} onChange={e=>setNewR({...newR, performed_by:e.target.value})} />
          <input className="input" placeholder="Parts Used" value={newR.parts_used||''} onChange={e=>setNewR({...newR, parts_used:e.target.value})} />
          <input className="input" type="number" step="0.1" placeholder="Labour Hours" value={newR.labour_hours||''} onChange={e=>setNewR({...newR, labour_hours:Number(e.target.value)})} />
          <input className="input" type="number" step="0.01" placeholder="Cost ($)" value={newR.cost||''} onChange={e=>setNewR({...newR, cost:Number(e.target.value)})} />
          <select className="input" value={newR.status||'Open'} onChange={e=>setNewR({...newR, status:e.target.value as any})}>
            <option>Open</option><option>Closed</option>
          </select>
          <input className="input" type="number" placeholder="Next Due km (optional)" value={newR.next_due_km||''} onChange={e=>setNewR({...newR, next_due_km:Number(e.target.value)})} />
          <input className="input" type="date" placeholder="Next Due date (optional)" value={newR.next_due_date||''} onChange={e=>setNewR({...newR, next_due_date:e.target.value})} />
          <input className="input col-span-full" placeholder="Description" value={newR.description||''} onChange={e=>setNewR({...newR, description:e.target.value})} />
          <button className="btn" onClick={add}>Add Work Order</button>
        </div>
      </div>
      <div className="card p-5">
        <h2 className="text-xl font-semibold mb-3">Recent Repairs / Work Orders</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left">
              <th className="p-2">Reported</th><th className="p-2">Vehicle</th><th className="p-2">Type</th><th className="p-2">Status</th><th className="p-2">Cost</th><th className="p-2">Performed By</th><th className="p-2">Notes</th>
            </tr></thead>
            <tbody>
              {repairs.map(r=>(
                <tr key={r.id} className="border-t border-neutral-200 dark:border-neutral-800">
                  <td className="p-2">{r.reported_date}</td>
                  <td className="p-2">{r.vehicle_id}</td>
                  <td className="p-2">{r.work_type||''}</td>
                  <td className="p-2">{r.status}</td>
                  <td className="p-2">{r.cost||''}</td>
                  <td className="p-2">{r.performed_by||''}</td>
                  <td className="p-2">{r.description||''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
