-- Votos de la elección del Vigía de Seguridad y Salud en el Trabajo. Una fila por trabajador (una sola
-- votación por cédula). Sin políticas RLS: solo el servidor (service_role) lee y escribe.
create table if not exists public.votos_vigia (
  id bigint generated always as identity primary key,
  nombre text not null,
  cedula text not null unique,
  candidata text not null check (candidata in ('Nataly De La Hoz Natera', 'Sandra Echeverría Gómez', 'Eilin Licona Camargo')),
  creado_en timestamptz not null default now()
);

alter table public.votos_vigia enable row level security;
