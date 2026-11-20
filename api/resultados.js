// GET /api/resultados: conteo de votos por candidata para el acta (sin datos de quién votó).
import { contar, db, responder, TABLA } from '../server/db.js'

export default async function handler(req, res) {
  if (req.method !== 'GET') return responder(res, 405, { error: 'Método no permitido.' })
  try {
    const { data, error } = await db().from(TABLA).select('candidata')
    if (error) throw error
    return responder(res, 200, contar(data))
  } catch (error) {
    console.error(error)
    return responder(res, 500, { error: 'No se pudieron leer los resultados.' })
  }
}
