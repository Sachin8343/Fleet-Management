'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

type Inspection = {
  id?: number;
  inspection_date: string;
  vehicle_id: string;
  inspector_name?: string | null;
  odometer_km?: number | null;
  any_faults?: boolean;
  overall_condition?: 'OK'|'Needs_Attention'|'Critical'|null;
  notes?: string | null;
};

export default function InspectionsPage(){
  const [inspections,setInspections]=useState<Inspection[]>([]);
  const [vehicles,setVehicles]=useState<{vehicle_id:string}[]>([]);
  const [newI,setNewI]=useState<Inspection>({
    inspection_date: new Date().toISOString().slice(0,10),
    vehicle_id: '',
    any_faults: false,
    overall_condition: 'OK'
  });

  const load = async ()=>{
    const v = await supabase.from('vehicles').select('vehicle_id').eq('active', true).order('vehicle_id');
    if(!v.error && v.data) setVehicles(v.data);
    const i = await supabase.from('inspections').select('*').order('inspection_date',{ascending:false}).limit(100);
    if(!i.error && i.data) setInspections(i.data as Inspection[]);
  };
  useEffect(()=>{ load(); },[]);

  const add = async ()=>{
    if(!newI.vehicle_id) return;
    const {error} = await supabase.from('inspections').insert([newI]);
    if(!error){ setNewI({...newI, vehicle_id:''}); load(); }
  };

  return (
    <div className="grid gap-6">
      <div className="card p-5">
        <h2 className="text-xl font-semibold mb-3">New Inspection</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <input className="input" type="date" value={newI.inspection_date} onChange={e=>setNewI({...newI, inspection_date:e.target.value})} />
          <select className="input" value={newI.vehicle_id} onChange={e=>setNewI({...newI, vehicle_id:e.target.value})}>
            <option value="">Select Vehicle</option>
            {vehicles.map(v=><option key={v.vehicle_id} value={v.vehicle_id}>{v.vehicle_id}</option>)}
          </select>
          <input className="input" placeholder="Inspector Name" value={newI.inspector_name||''} onChange={e=>setNewI({...newI, inspector_name:e.target.value})} />
          <input className="input" type="number" placeholder="Odometer (km)" value={newI.odometer_km||''} onChange={e=>setNewI({...newI, odometer_km:Number(e.target.value)})} />
          <label className="flex items-center gap-2"><input type="checkbox" checked={!!newI.any_faults} onChange={e=>setNewI({...newI, any_faults:e.target.checked})} /> Any Faults</label>
          <select className="input" value={newI.overall_condition||'OK'} onChange={e=>setNewI({...newI, overall_condition:e.target.value as any})}>
            <option>OK</option><option>Needs_Attention</option><option>Critical</option>
          </select>
          <input className="input col-span-full" placeholder="Notes" value={newI.notes||''} onChange={e=>setNewI({...newI, notes:e.target.value})} />
          <button className="btn" onClick={add}>Add Inspection</button>
        </div>
      </div>
      <div className="card p-5">
        <h2 className="text-xl font-semibold mb-3">Recent Inspections</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left">
              <th className="p-2">Date</th><th className="p-2">Vehicle</th><th className="p-2">Odometer</th><th className="p-2">Condition</th><th className="p-2">Faults</th><th className="p-2">Inspector</th><th className="p-2">Notes</th>
            </tr></thead>
            <tbody>
              {inspections.map(i=>(
                <tr key={i.id} className="border-t border-neutral-200 dark:border-neutral-800">
                  <td className="p-2">{i.inspection_date}</td>
                  <td className="p-2">{i.vehicle_id}</td>
                  <td className="p-2">{i.odometer_km||''}</td>
                  <td className="p-2">{i.overall_condition}</td>
                  <td className="p-2">{i.any_faults?'Yes':'No'}</td>
                  <td className="p-2">{i.inspector_name||''}</td>
                  <td className="p-2">{i.notes||''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
