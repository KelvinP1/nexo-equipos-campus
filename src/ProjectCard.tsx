import type { CSSProperties } from 'react'
import SpotlightCard from './components/reactbits/SpotlightCard'

export type Project = {
  id: string; name: string; area: string; description: string;
  skills: string[]; hours: number; stage: string
}

type Props = {
  project: Project
  matchedSkills: string[]
  score: number
  hasProfile: boolean
  applied: boolean
  onOpen: () => void
}

const areaStyle: Record<string, { color: string; symbol: string }> = {
  Sostenibilidad: { color: '0', symbol: '↻' },
  Educación: { color: '1', symbol: 'Aa' },
  'Impacto social': { color: '2', symbol: '◎' },
  Tecnología: { color: '3', symbol: '</>' },
}

export default function ProjectCard({ project, matchedSkills, score, hasProfile, applied, onOpen }: Props) {
  const art = areaStyle[project.area] || areaStyle.Tecnología
  const scoreLabel = hasProfile ? `${score}% de coincidencia` : 'Descubre tu coincidencia'

  return (
    <SpotlightCard className="card-spotlight" spotlightColor="#418dff" intensity={0.12} spotlightSize={270} borderGlow={0.4} proximity={0} ambient={false} flare={false}>
    <article className="card" aria-labelledby={`project-${project.id}`}>
      <div className={`card-art color-${art.color}`}>
        <span>{project.area}</span>
        <strong aria-hidden="true">{art.symbol}</strong>
        <span>{project.stage}</span>
      </div>
      <div className="card-body">
        <div className="meta">
          <span className="time-label"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7" stroke="currentColor"/><path d="M10 6v4l3 2" stroke="currentColor" strokeLinecap="round"/></svg>{project.hours} h / semana</span>
          <span>{project.id.startsWith('demo-') ? 'Ejemplo' : 'Tu proyecto'}</span>
        </div>
        <h3 id={`project-${project.id}`}>{project.name}</h3>
        <p>{project.description}</p>
        <small>El equipo necesita</small>
        <div className="tags">
          {project.skills.map(skill => (
            <span className={matchedSkills.includes(skill) ? 'matching' : ''} key={skill}>
              {matchedSkills.includes(skill) && <span className="skill-check" aria-hidden="true">✓</span>}{skill}
            </span>
          ))}
        </div>
        <div className="card-bottom">
          <div className="match-summary">
            <span>{scoreLabel}</span>
            {hasProfile && <div className="match-track" role="meter" aria-label="Coincidencia con tu perfil" aria-valuemin={0} aria-valuemax={100} aria-valuenow={score} style={{ '--match': `${score}%` } as CSSProperties}><i /></div>}
          </div>
          <button onClick={onOpen} aria-label={`${applied ? 'Ver solicitud para' : 'Ver proyecto'} ${project.name}`}>{applied ? 'Ver solicitud' : 'Ver proyecto'}</button>
        </div>
      </div>
    </article>
    </SpotlightCard>
  )
}
