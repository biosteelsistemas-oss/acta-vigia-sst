// Datos fijos del acta (tal como aparecen en Acta_Eleccion_Vigia_SST_SanitHelp.pdf).
export const CANDIDATAS = ['Nataly De La Hoz Natera', 'Sandra Echeverría Gómez', 'Eilin Licona Camargo']

// La fecha de votación es la del día en que se abre la página (hora de Colombia), p. ej. "23 de octubre de 2026".
const hoy = new Date().toLocaleDateString('es-CO', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'America/Bogota' })

export const DATOS_ACTA = [
  ['Empresa', 'SanitHelp'],
  ['Fecha de votación', hoy],
  ['Lugar / Modalidad', 'Votación virtual'],
  ['Horario', '10:00 a. m. a 12:00 m.'],
]

export const AVISOS = [
  'El voto era libre y voluntario.',
  'La selección del candidato era individual.',
  'Cada trabajador debía elegir únicamente una opción.',
  'La información de la elección sería tratada de manera confidencial.',
  'Los resultados serían consolidados una vez finalizado el período de votación.',
]

// Los mismos avisos, en presente, para la pantalla de inicio.
export const REGLAS = [
  'El voto es libre y voluntario.',
  'La selección de la candidata es individual.',
  'Cada trabajador elige únicamente una opción.',
  'La información de la elección se trata de manera confidencial.',
  'Los resultados se consolidan al finalizar el período de votación.',
]

export const FIRMAS = [
  { rol: 'Responsable del proceso', nombre: 'Heisa Buelvas', cargo: 'Responsable del SG-SST' },
  { rol: 'Testigo / representante', nombre: 'Anderson Cantor', cargo: 'Coordinador de Servicios' },
]

// Candidata con más votos; null si no hay votos o si hay empate en el primer lugar.
export function ganadora(conteo) {
  const maximo = Math.max(0, ...conteo.map((fila) => fila.votos))
  const primeras = conteo.filter((fila) => fila.votos === maximo)
  return maximo > 0 && primeras.length === 1 ? primeras[0] : null
}
