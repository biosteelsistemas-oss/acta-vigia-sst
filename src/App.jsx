import { useCallback, useEffect, useMemo, useState } from 'react'
import logo from './assets/logo_sanithelp.png'
import { AVISOS, CANDIDATAS, DATOS_ACTA, FIRMAS, ganadora, REGLAS } from './acta.js'
import { Icono } from './iconos.jsx'

const VISTAS = [
  { id: 'inicio', label: 'Inicio', icono: 'inicio', titulo: 'Panel de la elección' },
  { id: 'votar', label: 'Votación', icono: 'votar', titulo: 'Formulario de votación' },
  { id: 'respuestas', label: 'Respuestas', icono: 'respuestas', titulo: 'Respuestas registradas' },
  { id: 'acta', label: 'Acta', icono: 'acta', titulo: 'Acta de la elección' },
]

const ICONOS_DATOS = { 'Empresa': 'empresa', 'Fecha de votación': 'calendario', 'Lugar / Modalidad': 'monitor', 'Horario': 'reloj' }
const ICONOS_REGLAS = ['mano', 'usuario', 'objetivo', 'candado', 'grafico']
const ICONOS_FIRMAS = ['escudo', 'firma']

async function pedir(url, opciones = {}) {
  const res = await fetch(url, { ...opciones, headers: { 'Content-Type': 'application/json', ...opciones.headers } })
  const body = await res.json().catch(() => ({}))
  if (!res.ok) throw Object.assign(new Error(body.error || 'Error de conexión.'), { status: res.status })
  return body
}

function usarMedia(consulta) {
  const [coincide, setCoincide] = useState(() => window.matchMedia(consulta).matches)
  useEffect(() => {
    const lista = window.matchMedia(consulta)
    const cambiar = () => setCoincide(lista.matches)
    lista.addEventListener('change', cambiar)
    return () => lista.removeEventListener('change', cambiar)
  }, [consulta])
  return coincide
}

const conteoVacio = () => CANDIDATAS.map((nombre) => ({ nombre, votos: 0 }))
const iniciales = (nombre) => nombre.split(' ').filter((parte) => parte.length > 2).slice(0, 2).map((parte) => parte[0]).join('')

// Avatar de persona: silueta con las iniciales en una etiqueta.
function Persona({ nombre, pequeno = false }) {
  return (
    <div className={`avatar ${pequeno ? 'pequeno' : ''}`} title={nombre}>
      <Icono nombre="usuario" tamano={pequeno ? 18 : 22} />
      <span className="avatar-iniciales">{iniciales(nombre)}</span>
    </div>
  )
}

function Titulo({ icono, children, nivel: Nivel = 'h2' }) {
  return (
    <Nivel className="titulo-icono">
      <span className="titulo-icono-marca"><Icono nombre={icono} tamano={18} /></span>
      {children}
    </Nivel>
  )
}

// Acta formal (réplica del PDF). Solo aparece al imprimir o guardar en PDF.
function ActaImpresa({ resultados }) {
  const conteo = resultados?.conteo || conteoVacio()
  const elegida = ganadora(conteo)
  const empate = resultados && resultados.total > 0 && !elegida

  return (
    <article className="acta solo-print">
      <header className="acta-encabezado">
        <img src={logo} alt="SanitHelp" className="acta-logo" />
        <h1>Acta de votación y elección del Vigía de Seguridad y Salud en el Trabajo</h1>
      </header>

      <table className="acta-datos">
        <tbody>
          {DATOS_ACTA.map(([etiqueta, valor]) => (
            <tr key={etiqueta}><th scope="row">{etiqueta}</th><td>{valor}</td></tr>
          ))}
        </tbody>
      </table>

      <h2>1. Objeto</h2>
      <p>Mediante la presente acta se deja constancia del proceso de votación realizado para la elección del Vigía de Seguridad y Salud en el Trabajo, garantizando la participación democrática de los trabajadores y la libertad y confidencialidad del voto.</p>
      <p>La votación fue realizada mediante un formulario electrónico, diseñado de forma que cada trabajador pudiera seleccionar libremente al candidato de su preferencia.</p>

      <h2>2. Candidatos</h2>
      <p>Para el proceso de elección se presentaron los siguientes candidatos:</p>
      <ol className="acta-candidatas">
        {CANDIDATAS.map((nombre) => <li key={nombre}><strong>{nombre}</strong></li>)}
      </ol>

      <h2>3. Desarrollo de la votación</h2>
      <p>La votación se habilitó para los trabajadores de la empresa dentro del horario establecido, mediante modalidad virtual.</p>
      <p>Se informó a los participantes que:</p>
      <ul>{AVISOS.map((aviso) => <li key={aviso}>{aviso}</li>)}</ul>

      <h2>4. Resultados</h2>
      <p>Una vez cerrada la votación, se realizó el conteo de los votos obtenidos, con los siguientes resultados:</p>
      <table className="acta-resultados">
        <thead><tr><th>Candidato</th><th>Número de votos</th></tr></thead>
        <tbody>
          {conteo.map((fila) => (
            <tr key={fila.nombre} className={elegida?.nombre === fila.nombre ? 'ganadora' : ''}>
              <td>{fila.nombre}</td>
              <td>{resultados ? fila.votos : '…'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="acta-total">Total de votos registrados: {resultados ? resultados.total : '…'}</p>

      <h2>5. Resultado de la elección</h2>
      {elegida ? (
        <>
          <p>De acuerdo con el resultado obtenido, la candidata con mayor número de votos fue:</p>
          <p className="acta-elegida">{elegida.nombre.toUpperCase()}</p>
          <p>Con un total de {elegida.votos} {elegida.votos === 1 ? 'voto' : 'votos'}, quedando elegida como Vigía de Seguridad y Salud en el Trabajo.</p>
        </>
      ) : (
        <p className="acta-pendiente">{empate ? 'Hay un empate en el primer lugar. Se debe definir el desempate antes de firmar el acta.' : 'Aún no hay votos registrados.'}</p>
      )}

      <h2>6. Constancia</h2>
      <p>Se deja constancia de que el proceso se desarrolló garantizando la participación de los trabajadores y respetando los principios de libertad y confidencialidad del voto.</p>
      <p>Para constancia, se firma la presente acta una vez finalizado el proceso electoral.</p>
      <div className="acta-firmas">
        {FIRMAS.map((firma) => (
          <div key={firma.rol} className="acta-firma">
            <div className="acta-firma-rol">{firma.rol}</div>
            <strong>{firma.nombre}</strong>
            <span>{firma.cargo}</span>
            <span className="acta-firma-linea">Firma: ______________________</span>
          </div>
        ))}
      </div>
      <footer className="acta-pie">SanitHelp - Sistema de Gestión de Seguridad y Salud en el Trabajo</footer>
    </article>
  )
}

function Candidatas({ resultados }) {
  const conteo = resultados?.conteo || conteoVacio()
  const total = resultados?.total || 0
  const elegida = ganadora(conteo)

  return (
    <div className="candidatas-grid">
      {conteo.map((fila, index) => {
        const porcentaje = total ? Math.round((fila.votos / total) * 100) : 0
        const esGanadora = elegida?.nombre === fila.nombre
        return (
          <article key={fila.nombre} className={`candidata ${esGanadora ? 'ganadora' : ''}`}>
            <div className="candidata-cabecera">
              <Persona nombre={fila.nombre} />
              <div>
                <span className="candidata-numero">Candidata {index + 1}</span>
                <h3>{fila.nombre}</h3>
              </div>
              {esGanadora && <span className="insignia"><Icono nombre="trofeo" tamano={14} />Elegida</span>}
            </div>
            <div className="barra-votos" aria-hidden="true"><div style={{ width: `${porcentaje}%` }} /></div>
            <div className="candidata-pie">
              <strong>{resultados ? fila.votos : '…'} {fila.votos === 1 ? 'voto' : 'votos'}</strong>
              <span>{porcentaje}%</span>
            </div>
          </article>
        )
      })}
    </div>
  )
}

function Responsables() {
  return FIRMAS.map((firma, index) => (
    <div key={firma.rol} className="responsable">
      <Persona nombre={firma.nombre} pequeno />
      <div>
        <strong>{firma.nombre}</strong>
        <span>{firma.cargo}</span>
      </div>
      <span className="etiqueta"><Icono nombre={ICONOS_FIRMAS[index]} tamano={14} />{firma.rol}</span>
    </div>
  ))
}

function Inicio({ resultados, error, ir }) {
  const total = resultados?.total || 0
  const elegida = ganadora(resultados?.conteo || conteoVacio())
  const estado = !resultados ? 'Cargando…' : elegida ? 'Con ganadora' : total > 0 ? 'Empate' : 'Sin votos aún'

  return (
    <div className="pagina">
      <section className="hero">
        <div className="hero-cuerpo">
          <p className="hero-kicker"><Icono nombre="escudo" tamano={16} />SG-SST · SanitHelp</p>
          <h1>Elección del Vigía de Seguridad y Salud en el Trabajo</h1>
          <p className="hero-texto">Participa en la elección democrática del vigía SST. Tu voto es libre, individual y confidencial.</p>
          <ul className="chips">
            {DATOS_ACTA.slice(1).map(([etiqueta, valor]) => (
              <li key={etiqueta}>
                <Icono nombre={ICONOS_DATOS[etiqueta]} tamano={18} />
                <div><span>{etiqueta}</span>{valor}</div>
              </li>
            ))}
          </ul>
          <div className="hero-acciones">
            <button type="button" className="boton claro" onClick={() => ir('votar')}><Icono nombre="votar" />Votar ahora</button>
            <button type="button" className="boton fantasma" onClick={() => ir('acta')}><Icono nombre="acta" />Ver acta</button>
          </div>
        </div>
        <div className="hero-marca" aria-hidden="true"><Icono nombre="escudo" tamano={150} /></div>
      </section>

      <section className="indicadores">
        <div className="indicador">
          <span className="indicador-icono azul"><Icono nombre="votar" tamano={22} /></span>
          <div><span>Votos registrados</span><strong>{resultados ? total : '…'}</strong></div>
        </div>
        <div className="indicador">
          <span className="indicador-icono teal"><Icono nombre="usuarios" tamano={22} /></span>
          <div><span>Candidatas</span><strong>{CANDIDATAS.length}</strong></div>
        </div>
        <div className="indicador">
          <span className={`indicador-icono ${elegida ? 'verde' : 'gris'}`}><Icono nombre={elegida ? 'trofeo' : 'reloj'} tamano={22} /></span>
          <div><span>Estado</span><strong className="indicador-texto">{estado}</strong></div>
        </div>
      </section>

      {error && <p className="mensaje error">{error}</p>}

      <section className="bloque">
        <div className="bloque-titulo">
          <Titulo icono="grafico">Candidatas y resultados</Titulo>
          <button type="button" className="boton-texto azul" onClick={() => ir('respuestas')}>Ver respuestas <Icono nombre="flecha" tamano={16} /></button>
        </div>
        <Candidatas resultados={resultados} />
      </section>

      <div className="columnas">
        <section className="bloque">
          <Titulo icono="check">Cómo funciona la votación</Titulo>
          <ul className="reglas">
            {REGLAS.map((regla, index) => (
              <li key={regla}><span className="regla-icono"><Icono nombre={ICONOS_REGLAS[index]} tamano={16} /></span>{regla}</li>
            ))}
          </ul>
        </section>
        <section className="bloque">
          <Titulo icono="usuarios">Responsables del proceso</Titulo>
          <Responsables />
        </section>
      </div>
    </div>
  )
}

function Votacion({ ir }) {
  const [form, setForm] = useState({ nombre: '', cedula: '', candidata: '' })
  const [estado, setEstado] = useState({ enviando: false, error: '', listo: false })
  const cambiar = (campo) => (event) => setForm((actual) => ({ ...actual, [campo]: event.target.value }))

  async function enviar(event) {
    event.preventDefault()
    setEstado({ enviando: true, error: '', listo: false })
    try {
      await pedir('/api/votar', { method: 'POST', body: JSON.stringify(form) })
      setEstado({ enviando: false, error: '', listo: true })
    } catch (error) {
      setEstado({ enviando: false, error: error.message, listo: false })
    }
  }

  if (estado.listo) {
    return (
      <section className="tarjeta centrada">
        <div className="check" aria-hidden="true"><Icono nombre="check" tamano={34} /></div>
        <h1>Voto registrado</h1>
        <p>Gracias por participar en la elección del Vigía de Seguridad y Salud en el Trabajo. Tu voto es confidencial.</p>
        <button type="button" className="boton" onClick={() => ir('inicio')}><Icono nombre="inicio" />Volver al inicio</button>
      </section>
    )
  }

  return (
    <form className="tarjeta" onSubmit={enviar}>
      <p className="kicker"><Icono nombre="escudo" tamano={15} />Elección del Vigía SST · SanitHelp</p>
      <h1>Formulario de votación</h1>
      <ul className="avisos">
        <li><Icono nombre="mano" tamano={16} />El voto es libre, voluntario e individual.</li>
        <li><Icono nombre="objetivo" tamano={16} />Elige únicamente una opción.</li>
        <li><Icono nombre="candado" tamano={16} />La información de la elección se trata de manera confidencial.</li>
      </ul>

      <label className="campo">
        <span>Nombre completo</span>
        <div className="entrada">
          <Icono nombre="usuario" tamano={18} />
          <input value={form.nombre} onChange={cambiar('nombre')} required autoComplete="name" placeholder="Ej. María Pérez Gómez" />
        </div>
      </label>
      <label className="campo">
        <span>Número de cédula</span>
        <div className="entrada">
          <Icono nombre="cedula" tamano={18} />
          <input value={form.cedula} onChange={cambiar('cedula')} required inputMode="numeric" placeholder="Solo números" />
        </div>
        <small>Solo se usa para verificar que cada trabajador vote una vez.</small>
      </label>

      <fieldset className="candidatas">
        <legend>Elige una candidata</legend>
        {CANDIDATAS.map((nombre, index) => (
          <label key={nombre} className={`opcion ${form.candidata === nombre ? 'activa' : ''}`}>
            <input type="radio" name="candidata" value={nombre} checked={form.candidata === nombre} onChange={cambiar('candidata')} required />
            <Persona nombre={nombre} pequeno />
            <span className="opcion-texto"><small>Candidata {index + 1}</small>{nombre}</span>
            <span className="opcion-marca"><Icono nombre="check" tamano={16} /></span>
          </label>
        ))}
      </fieldset>

      {estado.error && <p className="mensaje error">{estado.error}</p>}
      <button type="submit" className="boton ancho" disabled={estado.enviando}>
        <Icono nombre="votar" />{estado.enviando ? 'Enviando…' : 'Registrar mi voto'}
      </button>
    </form>
  )
}

// Descarga las respuestas en CSV (separado por punto y coma para Excel en español).
function descargarCsv(votos) {
  const celda = (valor) => `"${String(valor).replace(/"/g, '""')}"`
  const filas = [['#', 'Fecha', 'Nombre', 'Cédula', 'Candidata'], ...votos.map((voto, index) => [
    index + 1, new Date(voto.creado_en).toLocaleString('es-CO'), voto.nombre, voto.cedula, voto.candidata,
  ])]
  const blob = new Blob(['﻿' + filas.map((fila) => fila.map(celda).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' })
  const enlace = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: 'respuestas_vigia_sst.csv' })
  enlace.click()
  URL.revokeObjectURL(enlace.href)
}

function Respuestas() {
  const [clave, setClave] = useState(() => sessionStorage.getItem('clave-vigia') || '')
  const [claveEscrita, setClaveEscrita] = useState('')
  const [datos, setDatos] = useState(null)
  const [error, setError] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [cargando, setCargando] = useState(false)

  const cargar = useCallback(async () => {
    if (!clave) return
    setError('')
    setCargando(true)
    try {
      setDatos(await pedir('/api/respuestas', { headers: { 'x-clave': clave } }))
      try { sessionStorage.setItem('clave-vigia', clave) } catch { /* sin almacenamiento */ }
    } catch (e) {
      if (e.status === 401) {
        try { sessionStorage.removeItem('clave-vigia') } catch { /* sin almacenamiento */ }
        setClave('')
        setDatos(null)
      }
      setError(e.message)
    } finally {
      setCargando(false)
    }
  }, [clave])

  useEffect(() => { cargar() }, [cargar])

  if (!clave) {
    return (
      <section className="tarjeta">
        <Titulo icono="respuestas" nivel="h1">Respuestas</Titulo>
        <form onSubmit={(event) => { event.preventDefault(); setError(''); setClave(claveEscrita.trim()) }}>
          <label className="campo">
            <span>Clave de acceso</span>
            <div className="entrada">
              <Icono nombre="candado" tamano={18} />
              <input type="password" value={claveEscrita} onChange={(event) => setClaveEscrita(event.target.value)} required autoComplete="current-password" placeholder="Clave del administrador" />
            </div>
          </label>
          {error && <p className="mensaje error">{error}</p>}
          <button type="submit" className="boton">Entrar a respuestas</button>
        </form>
      </section>
    )
  }

  const filtrados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase()
    const votos = (datos?.votos || []).map((voto, index) => ({ ...voto, numero: index + 1 }))
    return texto ? votos.filter((voto) => `${voto.nombre} ${voto.cedula} ${voto.candidata}`.toLowerCase().includes(texto)) : votos
  }, [datos, busqueda])

  return (
    <section className="tarjeta ancha">
      <div className="fila-titulo">
        <Titulo icono="respuestas" nivel="h1">Respuestas</Titulo>
        <div className="acciones">
          <button type="button" className="boton secundario" onClick={cargar} disabled={cargando}>
            <Icono nombre="actualizar" className={cargando ? 'girando' : ''} />Actualizar
          </button>
          <button type="button" className="boton" onClick={() => descargarCsv(datos.votos)} disabled={!datos?.votos.length}>
            <Icono nombre="descargar" />Descargar Excel
          </button>
        </div>
      </div>
      {error && <p className="mensaje error">{error}</p>}
      {!datos ? (!error && <p className="vacio">Cargando…</p>) : (
        <>
          <div className="resumen">
            {datos.conteo.map((fila) => (
              <div key={fila.nombre} className="resumen-item">
                <Persona nombre={fila.nombre} pequeno />
                <div><span>{fila.nombre}</span><strong>{fila.votos}</strong></div>
              </div>
            ))}
            <div className="resumen-item total">
              <span className="indicador-icono azul"><Icono nombre="votar" tamano={20} /></span>
              <div><span>Total</span><strong>{datos.total}</strong></div>
            </div>
          </div>

          {datos.votos.length === 0 ? (
            <div className="vacio"><Icono nombre="votar" tamano={40} /><p>Aún no hay votos registrados.</p></div>
          ) : (
            <>
              <label className="buscador">
                <Icono nombre="buscar" tamano={18} />
                <input value={busqueda} onChange={(event) => setBusqueda(event.target.value)} placeholder="Buscar por nombre, cédula o candidata" aria-label="Buscar respuestas" />
              </label>
              <div className="tabla-scroll">
                <table className="tabla">
                  <thead><tr><th>#</th><th>Fecha</th><th>Votante</th><th>Cédula</th><th>Candidata</th></tr></thead>
                  <tbody>
                    {filtrados.map((voto) => (
                      <tr key={voto.id}>
                        <td>{voto.numero}</td>
                        <td className="sin-salto">{new Date(voto.creado_en).toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' })}</td>
                        <td><span className="celda-persona"><Persona nombre={voto.nombre} pequeno />{voto.nombre}</span></td>
                        <td>{voto.cedula}</td>
                        <td><span className="etiqueta">{voto.candidata}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filtrados.length === 0 && <p className="vacio">Ninguna respuesta coincide con la búsqueda.</p>}
              </div>
            </>
          )}
        </>
      )}
    </section>
  )
}

// El acta dentro del aplicativo: las mismas secciones del documento, en tarjetas.
function Acta({ resultados }) {
  const conteo = resultados?.conteo || conteoVacio()
  const elegida = ganadora(conteo)
  const empate = resultados && resultados.total > 0 && !elegida

  return (
    <div className="pagina">
      <section className="bloque acta-app-cabecera">
        <div>
          <p className="kicker"><Icono nombre="acta" tamano={15} />Acta de votación</p>
          <h1>Elección del Vigía de Seguridad y Salud en el Trabajo</h1>
        </div>
        <button type="button" className="boton" onClick={() => window.print()}><Icono nombre="imprimir" />Imprimir / PDF</button>
        <dl className="datos-grid">
          {DATOS_ACTA.map(([etiqueta, valor]) => (
            <div key={etiqueta} className="dato">
              <span className="indicador-icono teal"><Icono nombre={ICONOS_DATOS[etiqueta]} tamano={20} /></span>
              <div><dt>{etiqueta}</dt><dd>{valor}</dd></div>
            </div>
          ))}
        </dl>
      </section>

      <div className="columnas iguales">
        <section className="bloque">
          <Titulo icono="objetivo">1. Objeto</Titulo>
          <p>Se deja constancia del proceso de votación realizado para la elección del Vigía de Seguridad y Salud en el Trabajo, garantizando la participación democrática de los trabajadores y la libertad y confidencialidad del voto.</p>
          <p>La votación se realizó mediante un formulario electrónico, para que cada trabajador seleccionara libremente al candidato de su preferencia.</p>
        </section>
        <section className="bloque">
          <Titulo icono="usuarios">2. Candidatos</Titulo>
          {CANDIDATAS.map((nombre, index) => (
            <div key={nombre} className="responsable">
              <Persona nombre={nombre} pequeno />
              <div><strong>{nombre}</strong><span>Candidata {index + 1}</span></div>
            </div>
          ))}
        </section>
      </div>

      <section className="bloque">
        <Titulo icono="monitor">3. Desarrollo de la votación</Titulo>
        <p>La votación se habilitó para los trabajadores de la empresa dentro del horario establecido, mediante modalidad virtual. Se informó a los participantes que:</p>
        <ul className="reglas en-columnas">
          {AVISOS.map((aviso, index) => (
            <li key={aviso}><span className="regla-icono"><Icono nombre={ICONOS_REGLAS[index]} tamano={16} /></span>{aviso}</li>
          ))}
        </ul>
      </section>

      <section className="bloque">
        <div className="bloque-titulo">
          <Titulo icono="grafico">4. Resultados</Titulo>
          <span className="etiqueta"><Icono nombre="votar" tamano={14} />Total: {resultados ? resultados.total : '…'} votos</span>
        </div>
        <Candidatas resultados={resultados} />
      </section>

      <section className={`bloque resultado-final ${elegida ? 'con-ganadora' : ''}`}>
        <span className="resultado-icono"><Icono nombre={elegida ? 'trofeo' : 'reloj'} tamano={34} /></span>
        <div>
          <Titulo icono="trofeo">5. Resultado de la elección</Titulo>
          {elegida ? (
            <>
              <p className="resultado-nombre">{elegida.nombre}</p>
              <p>Elegida como Vigía de Seguridad y Salud en el Trabajo con {elegida.votos} {elegida.votos === 1 ? 'voto' : 'votos'}.</p>
            </>
          ) : (
            <p>{empate ? 'Hay un empate en el primer lugar. Se debe definir el desempate antes de firmar el acta.' : 'El resultado aparecerá cuando se registren votos.'}</p>
          )}
        </div>
      </section>

      <section className="bloque">
        <Titulo icono="firma">6. Constancia</Titulo>
        <p>El proceso se desarrolló garantizando la participación de los trabajadores y respetando los principios de libertad y confidencialidad del voto. El acta se firma una vez finalizado el proceso electoral.</p>
        <div className="firmas-app">
          {FIRMAS.map((firma, index) => (
            <div key={firma.rol} className="firma-app">
              <span className="etiqueta"><Icono nombre={ICONOS_FIRMAS[index]} tamano={14} />{firma.rol}</span>
              <Persona nombre={firma.nombre} />
              <strong>{firma.nombre}</strong>
              <span>{firma.cargo}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default function App() {
  const [vista, setVista] = useState('inicio')
  const [resultados, setResultados] = useState(null)
  const [errorResultados, setErrorResultados] = useState('')
  const [menuAbierto, setMenuAbierto] = useState(false)
  const escritorio = usarMedia('(min-width: 1024px)')
  const menuVisible = escritorio || menuAbierto
  const actual = VISTAS.find((item) => item.id === vista)
  const ir = (id) => { setVista(id); setMenuAbierto(false); window.scrollTo(0, 0) }

  // En Inicio y Acta los resultados se refrescan solos cada 20 segundos.
  useEffect(() => {
    if (vista !== 'inicio' && vista !== 'acta') return
    const cargar = () => pedir('/api/resultados').then((datos) => { setResultados(datos); setErrorResultados('') }).catch((e) => setErrorResultados(e.message))
    cargar()
    const intervalo = setInterval(cargar, 20000)
    return () => clearInterval(intervalo)
  }, [vista])

  useEffect(() => {
    const cerrar = (event) => event.key === 'Escape' && setMenuAbierto(false)
    window.addEventListener('keydown', cerrar)
    return () => window.removeEventListener('keydown', cerrar)
  }, [])

  return (
    <div className="app">
      <header className="barra no-print">
        <button type="button" className="boton-menu" aria-label="Abrir menú" aria-expanded={menuAbierto} onClick={() => setMenuAbierto(true)}>
          <Icono nombre="menu" tamano={24} />
        </button>
        <img src={logo} alt="SanitHelp" className="barra-logo" />
        <div className="barra-titulo">
          <Icono nombre={actual.icono} />
          <span>{actual.titulo}</span>
        </div>
      </header>

      <div className={`velo no-print ${menuAbierto ? 'visible' : ''}`} onClick={() => setMenuAbierto(false)} />
      <nav className={`menu no-print ${menuAbierto ? 'abierto' : ''}`} aria-label="Menú principal" aria-hidden={!menuVisible}>
        <div className="menu-cabecera">
          <img src={logo} alt="SanitHelp" />
          <button type="button" className="boton-cerrar" aria-label="Cerrar menú" onClick={() => setMenuAbierto(false)} tabIndex={menuVisible ? 0 : -1}>
            <Icono nombre="cerrar" tamano={22} />
          </button>
        </div>
        <p className="menu-seccion">Elección Vigía SST</p>
        {VISTAS.map((item) => (
          <button key={item.id} type="button" className={`menu-item ${vista === item.id ? 'activo' : ''}`} onClick={() => ir(item.id)} tabIndex={menuVisible ? 0 : -1}>
            <span className="menu-icono"><Icono nombre={item.icono} /></span>
            {item.label}
          </button>
        ))}
        <div className="menu-pie">
          <Icono nombre="escudo" tamano={18} />
          <span>Sistema de Gestión de Seguridad y Salud en el Trabajo</span>
        </div>
      </nav>

      <main className="contenido">
        {vista === 'inicio' && <Inicio resultados={resultados} error={errorResultados} ir={ir} />}
        {vista === 'votar' && <Votacion ir={ir} />}
        {vista === 'respuestas' && <Respuestas />}
        {vista === 'acta' && <Acta resultados={resultados} />}
        <ActaImpresa resultados={resultados} />
      </main>
    </div>
  )
}
