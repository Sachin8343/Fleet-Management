create table if not exists vehicles (
  id bigserial primary key,
  vehicle_id text unique not null,
  plate_number text not null,
  make text,
  model text,
  year int,
  vin text,
  in_service_date date,
  active boolean default true,
  notes text,
  inserted_at timestamptz default now()
);

create table if not exists inspections (
  id bigserial primary key,
  inspection_date date not null,
  vehicle_id text not null references vehicles(vehicle_id) on delete cascade,
  inspector_name text,
  odometer_km int,
  any_faults boolean default false,
  overall_condition text check (overall_condition in ('OK','Needs_Attention','Critical')),
  notes text,
  inserted_at timestamptz default now()
);

create table if not exists repairs (
  id bigserial primary key,
  vehicle_id text not null references vehicles(vehicle_id) on delete cascade,
  reported_date date not null,
  work_date date,
  reported_by text,
  performed_by text,
  work_type text,
  description text,
  parts_used text,
  labour_hours numeric,
  cost numeric,
  status text check (status in ('Open','Closed')) default 'Open',
  next_due_km int,
  next_due_date date,
  inserted_at timestamptz default now()
);

alter table vehicles enable row level security;
alter table inspections enable row level security;
alter table repairs enable row level security;

create policy "vehicles_auth_all" on vehicles
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "inspections_auth_all" on inspections
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "repairs_auth_all" on repairs
  for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
