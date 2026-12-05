import { useEffect, useRef, useState } from 'react'
import './nexo.css'
import './visual.css'
import './refinements.css'
import NetworkArt from './NetworkArt'
import ProjectCard from './ProjectCard'
import type { Project } from './ProjectCard'
import { useNexoMotion } from './useNexoMotion'

type Profile = { name: string; skills: string[]; interests: string[]; hours: number }
type Application = { project: string; message: string }
const skills = ['React', 'Python', 'Diseño UX', 'Investigación', 'Marketing', 'Presentación']
const areas = ['Tecnología', 'Educación', 'Sostenibilidad', 'Impacto social']
const tabs = ['Explorar', 'Mis solicitudes', 'Mis proyectos']
function parameter(key: string, fallback: string) { return new URLSearchParams(location.search).get(key) || fallback }
const demo: Project[] = [
  { id: 'demo-1', name: 'Campus Circular', area: 'Sostenibilidad', description: 'Una segunda vida para los materiales del campus. Buscamos construir una web para conectar a estudiantes que quieren intercambiar sus materiales.', skills: ['React', 'Diseño UX'], hours: 4, stage: 'Prototipo' },
  { id: 'demo-2', name: 'Aprende a tu ritmo', area: 'Educación', description: 'Una herramienta para organizar sesiones de estudio. Necesitamos conversar con estudiantes y diseñar una experiencia sencilla.', skills: ['Investigación', 'Diseño UX'], hours: 3, stage: 'Validación' },
  { id: 'demo-3', name: 'Mapa Accesible', area: 'Impacto social', description: 'Identificamos barreras de accesibilidad en el campus para proponer rutas útiles en una plataforma colaborativa.', skills: ['Python', 'Investigación', 'Presentación'], hours: 5, stage: 'Idea' },
  { id: 'demo-4', name: 'Primer Portafolio', area: 'Tecnología', description: 'Ayudamos a estudiantes a mostrar su primer proyecto. Buscamos apoyo para desarrollar la web y comunicar la propuesta.', skills: ['React', 'Marketing'], hours: 4, stage: 'Prototipo' },
]
function read<T>(key: string, fallback: T): T { try { return JSON.parse(localStorage.getItem(key) || 'null') as T || fallback } catch { return fallback } }
function save(key: string, value: unknown) { localStorage.setItem(key, JSON.stringify(value)) }
function fit(project: Project, profile: Profile) {
  const shared = project.skills.filter(skill => profile.skills.includes(skill))
  const interest = profile.interests.includes(project.area)
  const time = profile.hours >= project.hours
  return { shared, interest, time, score: Math.round(shared.length / project.skills.length * 60 + (interest ? 20 : 0) + (time ? 20 : 0)) }
}
export default function App() {
  const [profile, setProfile] = useState<Profile>(() => read('nexo.profile', { name: '', skills: [], interests: [], hours: 4 }))
  const [projects, setProjects] = useState<Project[]>(() => read('nexo.projects', demo))
  const [applications, setApplications] = useState<Application[]>(() => read('nexo.applications', []))
  const [tab, setTab] = useState(() => { const value = parameter('vista', 'Explorar'); return tabs.includes(value) ? value : 'Explorar' })
  const [query, setQuery] = useState(() => parameter('q', ''))
  const [area, setArea] = useState(() => { const value = parameter('area', 'Todas'); return areas.includes(value) ? value : 'Todas' })
  const [sort, setSort] = useState(() => parameter('orden', 'afinidad') === 'tiempo' ? 'tiempo' : 'afinidad')
  const [modal, setModal] = useState<'profile' | 'publish' | null>(null)
  const [selected, setSelected] = useState<Project | null>(null)
  const [notice, setNotice] = useState('')
  const [removedApplication, setRemovedApplication] = useState<Application | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const alert = useRef<HTMLParagraphElement>(null)
  const isDialogOpen = Boolean(modal || selected)
  useNexoMotion(isDialogOpen)
  useEffect(() => {
    if (!isDialogOpen) return
    const element = dialog.current
    if (!element) return
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    element.showModal()
    element.querySelector<HTMLElement>('#dialog-title')?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = overflow
      if (previous?.isConnected) previous.focus()
    }
  }, [isDialogOpen])
  useEffect(() => {
    if (notice) alert.current?.focus()
  }, [notice])
  useEffect(() => {
    if (isDialogOpen && dialog.current && !dialog.current.contains(document.activeElement)) {
      dialog.current.querySelector<HTMLElement>('#dialog-title')?.focus()
    }
  }, [applications, isDialogOpen])
  useEffect(() => {
    const url = new URL(location.href)
    for (const [key, value, fallback] of [['vista', tab, 'Explorar'], ['q', query, ''], ['area', area, 'Todas'], ['orden', sort, 'afinidad']]) {
      if (value === fallback) url.searchParams.delete(key)
      else url.searchParams.set(key, value)
    }
    history.replaceState(null, '', url)
  }, [tab, query, area, sort])
  const changeProfile = (next: Profile) => { setProfile(next); save('nexo.profile', next) }
  const toggle = (field: 'skills' | 'interests', value: string) => changeProfile({ ...profile, [field]: profile[field].includes(value) ? profile[field].filter(item => item !== value) : [...profile[field], value] })
  const close = () => { setModal(null); setSelected(null); setNotice('') }
  const visible = projects.filter(project => (area === 'Todas' || project.area === area) && `${project.name} ${project.description} ${project.skills.join(' ')}`.toLowerCase().includes(query.toLowerCase()) && (tab !== 'Mis solicitudes' || applications.some(item => item.project === project.id)) && (tab !== 'Mis proyectos' || !project.id.startsWith('demo-'))).sort((a, b) => sort === 'tiempo' ? a.hours - b.hours : fit(b, profile).score - fit(a, profile).score)
  return <div className="nexo"><a className="skip-link" href="#proyectos">Saltar a los proyectos</a>
    <header><a className="brand" href="#" aria-label="Nexo, inicio" translate="no">nexo<span aria-hidden="true">●</span></a><nav aria-label="Principal">{tabs.map(item => <button aria-pressed={tab === item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)} key={item}>{item}</button>)}</nav><button className="profile" onClick={() => setModal('profile')}><span className="profile-name">{profile.name || 'Crear mi perfil'}</span><b aria-hidden="true">{profile.name[0] || '+'}</b></button></header>
    <main><div className="demo-banner"><b>Prototipo académico</b><span>Proyectos de ejemplo · Cambios locales en este navegador · No se envían solicitudes a otras personas</span></div>
      <section className="hero"><div><p className="eyebrow">Encuentra tu equipo en el campus</p><h1>Tu talento.<br/>El equipo que<br className="desktop-break"/> te faltaba.</h1><p className="intro">Hay proyectos que necesitan lo que tú sabes. Encuentra tu lugar, conoce qué puedes aportar y empieza a construir en equipo.</p><div className="actions"><button className="primary" onClick={() => setModal('publish')}>Publicar un proyecto</button><button className="secondary" onClick={() => setModal('profile')}>Encontrar mi equipo</button></div><p className="footnote">Sin importar tu carrera. Con ganas de construir.</p></div><div className="team-art" aria-label="Conectamos desarrollo, diseño e investigación"><NetworkArt/><div className="orbit"/><div className="orbit second"/><div className="idea">Una idea.<strong>Muchas formas<br/>de aportar.</strong></div><span className="floating one">&lt;/&gt; Desarrollo</span><span className="floating two">✳ Diseño</span><span className="floating three">◎ Investigación</span><small>Desarrollo + diseño + investigación</small></div></section>
      <section className="journey" aria-label="Cómo funciona Nexo"><div className="journey-item"><span className="journey-icon" aria-hidden="true">⌘</span><div><strong>Comparte tu talento</strong><p>Tus habilidades son el punto de partida.</p></div></div><div className="journey-item"><span className="journey-icon" aria-hidden="true">◎</span><div><strong>Encuentra tu lugar</strong><p>Descubre equipos que te complementan.</p></div></div><div className="journey-item"><span className="journey-icon" aria-hidden="true">✳</span><div><strong>Construye algo real</strong><p>Una idea compartida llega más lejos.</p></div></div></section><section className="workspace" id="proyectos" tabIndex={-1}><aside><p className="eyebrow">Tu perfil</p><h2>{profile.name ? `Hola, ${profile.name}` : '¿Qué puedes aportar?'}</h2><p>Completa tu perfil para descubrir dónde encajan tus habilidades.</p><div className="tags">{profile.skills.map(skill => <span key={skill}>{skill}</span>)}</div><button className="secondary full" onClick={() => setModal('profile')}>Editar mi perfil</button><div className="explanation"><span aria-hidden="true">✳</span><h3>Coincidencias con sentido</h3><p>Comparamos tus habilidades con los roles que faltan, tus intereses y el tiempo que puedes dedicar.</p><small>Reglas transparentes. Sin IA ni promesas de compatibilidad personal.</small></div></aside><div><div className="section-heading"><div><p className="eyebrow">Proyectos abiertos</p><h2>{tab === 'Explorar' ? 'Proyectos que suman contigo' : tab}</h2></div><small role="status" aria-live="polite" aria-atomic="true">{visible.length} {visible.length === 1 ? 'proyecto' : 'proyectos'}</small></div><div className="filters"><label className="search"><span aria-hidden="true">⌕</span><input name="buscar" autoComplete="off" type="search" aria-label="Buscar proyectos" placeholder="Busca una idea, habilidad o tema…" value={query} onChange={event => setQuery(event.target.value)}/></label><select name="filtro-area" aria-label="Área" value={area} onChange={event => setArea(event.target.value)}>{['Todas', ...areas].map(item => <option key={item}>{item}</option>)}</select></div><div className="results-toolbar"><p>{profile.skills.length ? 'Tus habilidades coincidentes aparecen marcadas.' : 'Completa tu perfil para ver qué equipos necesitan tu talento.'}</p><label>Ordenar por<select name="orden" value={sort} onChange={event => setSort(event.target.value)}><option value="afinidad">Coincidencia</option><option value="tiempo">Menos horas</option></select></label></div><div className="cards">{visible.map(project => { const match = fit(project, profile); return <ProjectCard key={project.id} project={project} score={match.score} matchedSkills={match.shared} hasProfile={Boolean(profile.skills.length)} applied={applications.some(item => item.project === project.id)} onOpen={() => { setSelected(project); setNotice('') }}/>  })}</div>{!visible.length && <div className="empty"><h3>{tab === 'Mis solicitudes' ? 'Tu próximo equipo empieza con un hola.' : 'Aún no hay proyectos aquí.'}</h3><p>Explora otra búsqueda o publica tu propia idea.</p><button className="secondary" onClick={() => { setTab('Explorar'); setQuery(''); setArea('Todas') }}>Explorar proyectos</button></div>}</div></section>
      <footer><a className="brand" href="#" aria-label="Nexo, inicio" translate="no">nexo<span aria-hidden="true">●</span></a><p>Conecta. Complementa. Construye.</p><small>Prototipo en validación · Sin usuarios reales verificados</small></footer>
    </main>{removedApplication && <div className="undo-notice" role="status"><span>Solicitud retirada.</span><button onClick={() => { const next = [...applications.filter(item => item.project !== removedApplication.project), removedApplication]; setApplications(next); save('nexo.applications', next); setRemovedApplication(null) }}>Deshacer</button><button className="undo-close" aria-label="Cerrar aviso" onClick={() => setRemovedApplication(null)}>×</button></div>}
    {(modal || selected) && <dialog ref={dialog} className="modal" aria-labelledby="dialog-title" onCancel={event => { event.preventDefault(); close() }} onClick={event => { if (event.target === event.currentTarget) { const box = event.currentTarget.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close() } }}><button className="close" aria-label="Cerrar" onClick={close}>×</button>
      {modal === 'profile' && <form onSubmit={event => { event.preventDefault(); close() }}><p className="eyebrow">Tu talento, tu perfil</p><h2 id="dialog-title" tabIndex={-1}>Encuentra dónde aportar</h2><label>Tu nombre<input name="nombre" autoComplete="given-name" required maxLength={60} value={profile.name} onChange={event => changeProfile({ ...profile, name: event.target.value })}/></label><fieldset><legend>¿Qué habilidades tienes?</legend><div className="choices">{skills.map(skill => <button type="button" aria-pressed={profile.skills.includes(skill)} key={skill} onClick={() => toggle('skills', skill)}>{skill}</button>)}</div></fieldset><fieldset><legend>¿Qué temas te interesan?</legend><div className="choices">{areas.map(item => <button type="button" aria-pressed={profile.interests.includes(item)} key={item} onClick={() => toggle('interests', item)}>{item}</button>)}</div></fieldset><label>Disponibilidad semanal: {profile.hours} horas<input name="disponibilidad" type="range" min="1" max="20" value={profile.hours} onChange={event => changeProfile({ ...profile, hours: Number(event.target.value) })}/></label><button className="primary full">Guardar perfil</button></form>}
      {modal === 'publish' && <form onSubmit={event => { event.preventDefault(); const data = new FormData(event.currentTarget); const needed = data.getAll('skills').map(String); if (!needed.length) { setNotice('Selecciona al menos una habilidad.'); return } const project: Project = { id: crypto.randomUUID(), name: String(data.get('name')).trim(), description: String(data.get('description')).trim(), area: String(data.get('area')), skills: needed, hours: Number(data.get('hours')), stage: String(data.get('stage')) }; if (!project.name || project.description.length < 30) { setNotice('Agrega un nombre y una descripción de al menos 30 caracteres.'); return } const next = [project, ...projects]; setProjects(next); save('nexo.projects', next); setTab('Mis proyectos'); setQuery(''); setArea('Todas'); close() }}><p className="eyebrow">De idea a equipo</p><h2 id="dialog-title" tabIndex={-1}>Publica tu proyecto</h2><p>Esta publicación se guardará solo en tu navegador, como demostración.</p><label>Nombre del proyecto<input name="name" autoComplete="off" required maxLength={80}/></label><label>¿Qué quieren construir y qué ayuda necesitan?<textarea autoComplete="off" name="description" required minLength={30} maxLength={600}/></label><div className="form-row"><label>Área<select name="area">{areas.map(item => <option key={item}>{item}</option>)}</select></label><label>Etapa<select name="stage"><option>Idea</option><option>Validación</option><option>Prototipo</option></select></label></div><fieldset><legend>Habilidades que buscan</legend><div className="checkboxes">{skills.map(skill => <label key={skill}><input type="checkbox" name="skills" value={skill}/>{skill}</label>)}</div></fieldset><label>Horas por semana<input name="hours" type="number" min="1" max="20" defaultValue="4" required/></label>{notice && <p ref={alert} role="alert" tabIndex={-1}>{notice}</p>}<button className="primary full">Guardar proyecto de demostración</button></form>}
      {selected && (() => { const match = fit(selected, profile); const application = applications.find(item => item.project === selected.id); return <><p className="eyebrow">{selected.area} · {selected.stage}</p><h2 id="dialog-title" tabIndex={-1}>{selected.name}</h2><p>{selected.description}</p><p>{selected.hours} horas por semana · {selected.id.startsWith('demo-') ? 'Proyecto de ejemplo' : 'Tu proyecto local'}</p><div className="fit-panel"><h3>¿Por qué encaja contigo?</h3><p>Habilidades coincidentes: {match.shared.join(', ') || 'ninguna seleccionada'}.</p><p>{match.interest ? 'Comparte uno de tus intereses.' : 'Esta área no está entre tus intereses.'}</p><p>{match.time ? 'Tu disponibilidad cubre las horas propuestas.' : 'Requiere más horas de las que indicaste.'}</p><strong>{match.score}% = habilidades (60%) + interés (20%) + disponibilidad (20%)</strong></div>{application ? <div><h3>Solicitud guardada · demostración</h3><p>{application.message}</p><button className="secondary" onClick={() => { const next = applications.filter(item => item.project !== selected.id); setApplications(next); save('nexo.applications', next); close(); setRemovedApplication(application) }}>Retirar solicitud local</button></div> : <form onSubmit={event => { event.preventDefault(); if (!profile.name || !profile.skills.length) { setNotice('Completa tu nombre y al menos una habilidad desde tu perfil antes de postular.'); return } const message = String(new FormData(event.currentTarget).get('message')).trim(); if (message.length < 20) { setNotice('Escribe al menos 20 caracteres sobre tu aporte.'); return } const next = [...applications, { project: selected.id, message }]; setApplications(next); save('nexo.applications', next); setNotice('') }}><label>¿Cómo te gustaría aportar?<textarea autoComplete="off" name="message" required minLength={20} maxLength={500} placeholder="Puedo aportar en… Me interesa porque…"/></label><p>Es una simulación local. No se enviará a ninguna persona.</p>{notice && <p ref={alert} role="alert" tabIndex={-1}>{notice}</p>}<button className="primary full">Guardar solicitud de demostración</button></form>}</> })()}
    </dialog>}
  </div>
}
