// POST /api/votar  { nombre, cedula, candidata }: registra el voto. Una sola votación por cédula.
import { CANDIDATAS } from '../src/acta.js'
import { clean, db, responder, TABLA } from '../server/db.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return responder(res, 405, { error: 'Método no permitido.' })
  const nombre = clean(req.body?.nombre)
  const cedula = clean(req.body?.cedula).replace(/\D/g, '')
  const candidata = clean(req.body?.candidata)
  if (nombre.length < 3) return responder(res, 400, { error: 'Escribe tu nombre completo.' })
  if (cedula.length < 5) return responder(res, 400, { error: 'Escribe un número de cédula válido.' })
  if (!CANDIDATAS.includes(candidata)) return responder(res, 400, { error: 'Selecciona una candidata.' })

  try {
    const { error } = await db().from(TABLA).insert({ nombre, cedula, candidata })
    if (error?.code === '23505') return responder(res, 409, { error: 'Esta cédula ya registró su voto. Solo se permite un voto por trabajador.' })
    if (error) throw error
    return responder(res, 201, { ok: true })
  } catch (error) {
    console.error(error)
    return responder(res, 500, { error: 'No se pudo registrar el voto. Intenta de nuevo.' })
  }
}
