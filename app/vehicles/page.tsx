'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

type Vehicle = {
  id?: number;
  vehicle_id: string;
  plate_number: string;
  make?: string | null;
  model?: string | null;
  year?: number | null;
  vin?: string | null;
  in_service_date?: string | null;
  active?: boolean;
  notes?: string | null;
};

export default function VehiclesPage(){
  const [vehicles,setVehicles]=useState<Vehicle[]>([]);
  const [newV,setNewV]=useState<Vehicle>({vehicle_id:'', plate_number:'', active:true});

  const load = async ()=>{
    const {data,error}=await supabase.from('vehicles').select('*').order('vehicle_id');
    if(!error&&data) setVehicles(data as Vehicle[]);
  };
  useEffect(()=>{ load(); },[]);

  const add = async ()=>{
    if(!newV.vehicle_id || !newV.plate_number) return;
    const {error}=await supabase.from('vehicles').insert([newV]);
    if(!error){ setNewV({vehicle_id:'', plate_number:'', active:true}); load(); }
  };

  return (
    <div className="grid gap-6">
      <div className="card p-5">
        <h2 className="text-xl font-semibold mb-3">Add Vehicle</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <input className="input" placeholder="Vehicle ID" value={newV.vehicle_id} onChange={e=>setNewV({...newV, vehicle_id:e.target.value})} />
          <input className="input" placeholder="Plate Number" value={newV.plate_number} onChange={e=>setNewV({...newV, plate_number:e.target.value})} />
          <input className="input" placeholder="Make" value={newV.make||''} onChange={e=>setNewV({...newV, make:e.target.value})} />
          <input className="input" placeholder="Model" value={newV.model||''} onChange={e=>setNewV({...newV, model:e.target.value})} />
          <input className="input" type="number" placeholder="Year" value={newV.year||''} onChange={e=>setNewV({...newV, year:Number(e.target.value)})} />
          <input className="input" placeholder="VIN" value={newV.vin||''} onChange={e=>setNewV({...newV, vin:e.target.value})} />
          <label className="flex items-center gap-2"><input type="checkbox" checked={!!newV.active} onChange={e=>setNewV({...newV, active:e.target.checked})} /> Active</label>
          <input className="input col-span-full" placeholder="Notes" value={newV.notes||''} onChange={e=>setNewV({...newV, notes:e.target.value})} />
          <button className="btn" onClick={add}>Add Vehicle</button>
        </div>
      </div>
      <div className="card p-5">
        <h2 className="text-xl font-semibold mb-3">Vehicles</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left">
              <th className="p-2">Vehicle ID</th><th className="p-2">Plate</th><th className="p-2">Make/Model</th><th className="p-2">Year</th><th className="p-2">Active</th><th className="p-2">Notes</th>
            </tr></thead>
            <tbody>
              {vehicles.map(v=>(
                <tr key={v.id} className="border-t border-neutral-200 dark:border-neutral-800">
                  <td className="p-2">{v.vehicle_id}</td>
                  <td className="p-2">{v.plate_number}</td>
                  <td className="p-2">{v.make} {v.model}</td>
                  <td className="p-2">{v.year||''}</td>
                  <td className="p-2">{v.active?'Yes':'No'}</td>
                  <td className="p-2">{v.notes||''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
