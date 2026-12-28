import {Github,ExternalLink,Server,Code2} from 'lucide-react'
import {projects} from '../data'
import Section,{Reveal} from './Section'
const Mock=({kind})=><div className={'mock m'+kind} aria-hidden="true">{Array.from({length:7},(_,i)=><b key={i}/>)}</div>
export default function Projects(){
  return <Section id="projects" title="Selected projects">
    <div className="cards three">{projects.map((p,i)=><Reveal key={p.title} delay={(i%3)*100}><article className="card project">
      <div className="shot">{p.image?<img src={p.image} alt={p.title+' screenshot'} loading="lazy"/>:<Mock kind={i%3}/>}</div>
      <div className="project-head">
        <h3>{p.title}</h3>
        {p.status&&<span className={p.demo?'badge badge-live':'badge'}>{p.status}</span>}
      </div>
      <p className="muted">{p.text}</p>
      <ul className="tags">{p.tags.map(t=><li key={t}>{t}</li>)}</ul>
      <div className="row">
        {p.repo&&<a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer"><Github size={15}/> GitHub</a>}
        {p.api&&<a className="btn" href={p.api} target="_blank" rel="noopener noreferrer"><Server size={15}/> Backend API</a>}
        {p.demo&&<a className="btn solid" href={p.demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={15}/> Live Demo</a>}
        {!p.repo&&!p.demo&&!p.api&&<span className="btn btn-static"><Code2 size={15}/> Local Project</span>}
      </div>
    </article></Reveal>)}</div>
  </Section>
}
