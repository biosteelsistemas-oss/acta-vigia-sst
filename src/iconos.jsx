// Iconos de línea (24×24) dibujados con el color del texto.
const TRAZOS = {
  inicio: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  votar: 'M3 13h18v8H3z M7 13V4h10v9 M9.5 8.5l2 2 3.5-3.5',
  respuestas: 'M8 6h13 M8 12h13 M8 18h13 M3.5 6h.01 M3.5 12h.01 M3.5 18h.01',
  acta: 'M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z M14 3v5h5 M9 13h6 M9 17h6',
  usuarios: 'M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M22 20v-1a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
  usuario: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0',
  empresa: 'M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16 M15 9h4a1 1 0 0 1 1 1v11 M2 21h20 M8 8h3 M8 12h3 M8 16h3',
  calendario: 'M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4',
  reloj: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2',
  monitor: 'M3 4h18v12H3z M8 20h8 M12 16v4',
  escudo: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4',
  trofeo: 'M8 21h8 M12 17v4 M7 4h10v5a5 5 0 0 1-10 0z M7 6H4v2a3 3 0 0 0 3 3 M17 6h3v2a3 3 0 0 1-3 3',
  grafico: 'M3 21h18 M6 17v-5 M11 17V7 M16 17v-8 M21 17v-3',
  candado: 'M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4',
  objetivo: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M12 12h.01',
  mano: 'M7 11V6.5a1.5 1.5 0 0 1 3 0V11 M10 10V4.5a1.5 1.5 0 0 1 3 0V10 M13 10V5.5a1.5 1.5 0 0 1 3 0V12 M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5A6.5 6.5 0 0 1 5 16l-1.6-3.2a1.5 1.5 0 0 1 2.6-1.5L7 13',
  firma: 'M3 21h18 M5 17 15.5 6.5a2.1 2.1 0 0 1 3 3L8 20H5z',
  actualizar: 'M20 11a8 8 0 1 0-2.3 5.7 M20 4v7h-7',
  descargar: 'M12 4v11 M7 10l5 5 5-5 M4 20h16',
  imprimir: 'M7 8V3h10v5 M7 17H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-3 M7 14h10v7H7z',
  buscar: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M20 20l-4-4',
  check: 'M5 12.5l4.5 4.5L19 7',
  flecha: 'M5 12h14 M13 6l6 6-6 6',
  menu: 'M3 6h18 M3 12h18 M3 18h18',
  cerrar: 'M6 6l12 12 M18 6 6 18',
  cedula: 'M3 5h18v14H3z M9 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M5.5 16a3.5 3.5 0 0 1 7 0 M15 9h3 M15 13h3',
}

export function Icono({ nombre, tamano = 20, className = '' }) {
  return (
    <svg viewBox="0 0 24 24" width={tamano} height={tamano} className={`icono ${className}`} aria-hidden="true"
      fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={TRAZOS[nombre]} />
    </svg>
  )
}
