// Acceso a Supabase solo desde el servidor: la clave service_role nunca llega al navegador.
import { createClient } from '@supabase/supabase-js'
import { CANDIDATAS } from '../src/acta.js'

export const TABLA = 'votos_vigia'

export function db() {
  const { SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key } = process.env
  if (!url || !key) throw new Error('Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY.')
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
}

export const clean = (value) => (typeof value === 'string' ? value.trim().replace(/\s+/g, ' ').slice(0, 120) : '')

// Conteo por candidata, en el orden del acta.
export function contar(votos) {
  const conteo = CANDIDATAS.map((nombre) => ({ nombre, votos: votos.filter((voto) => voto.candidata === nombre).length }))
  return { conteo, total: votos.length }
}

// La clave del administrador va en el encabezado x-clave y se compara con CLAVE_ADMIN.
export function esAdmin(req) {
  const clave = process.env.CLAVE_ADMIN
  return Boolean(clave) && req.headers['x-clave'] === clave
}

export function responder(res, status, body) {
  res.status(status).setHeader('Cache-Control', 'no-store').json(body)
}
