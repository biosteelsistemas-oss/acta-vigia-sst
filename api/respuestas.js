// Respuestas de la votación.
//   GET    /api/respuestas         lista de votos con el conteo; requiere la clave del administrador (encabezado x-clave)
//   DELETE /api/respuestas?id=12   borra un voto; solo con la clave del administrador (encabezado x-clave)
import { contar, db, esAdmin, responder, TABLA } from '../server/db.js'

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      if (!esAdmin(req)) return responder(res, 401, { error: 'Clave incorrecta.' })
      const { data, error } = await db().from(TABLA).select('id, nombre, cedula, candidata, creado_en').order('creado_en')
      if (error) throw error
      return responder(res, 200, { votos: data, ...contar(data) })
    }
    if (req.method === 'DELETE') {
      if (!esAdmin(req)) return responder(res, 401, { error: 'Clave incorrecta.' })
      const id = Number(req.query.id)
      if (!Number.isInteger(id)) return responder(res, 400, { error: 'Falta el id del voto.' })
      const { error } = await db().from(TABLA).delete().eq('id', id)
      if (error) throw error
      return responder(res, 200, { ok: true })
    }
    return responder(res, 405, { error: 'Método no permitido.' })
  } catch (error) {
    console.error(error)
    return responder(res, 500, { error: 'No se pudieron leer las respuestas.' })
  }
}
