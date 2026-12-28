import {useEffect,useState} from 'react'
import {Code2,Palette,Braces,Atom,Server,Route,Database,GitBranch,GraduationCap} from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Section,{Reveal} from './components/Section'
import {useTheme} from './hooks'
import {skills,certificates} from './data'
const icons=[Code2,Palette,Braces,Atom,Server,Route,Database,GitBranch]
export default function App(){
  const [theme,toggle]=useTheme(),[loading,setLoading]=useState(true)
  useEffect(()=>{const t=setTimeout(()=>setLoading(false),1200);return ()=>clearTimeout(t)},[])
  if(loading)return <div className="loader" role="status" aria-label="Loading"><span>IS</span><i/></div>
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Navbar theme={theme} toggle={toggle}/>
    <main id="main">
      <Hero/>
      <Section id="about" title="About me"><Reveal className="split">
        <p className="lead">I’m an IT student and passionate web developer. I enjoy building creative websites, solving problems, and learning new technologies. My goal is to become a full-stack developer and contribute to Ethiopia’s technology community.</p>
        <dl>{[['Role','Frontend Developer & IT Student'],['University','Wolkite University'],['Location','Ethiopia'],['Goal','Full-Stack Developer']].map(([k,v])=><div key={k}><dt className="muted">{k}</dt><dd>{v}</dd></div>)}</dl>
      </Reveal></Section>
      <Section id="skills" title="Skills"><div className="cards four">{skills.map((s,i)=>{const I=icons[i];return <Reveal key={s} delay={i*60}><div className="card skill"><I size={28} strokeWidth={1.3}/><h3>{s}</h3></div></Reveal>})}</div></Section>
      <Projects/>
      <Section id="education" title="Education"><Reveal><div className="card edu"><GraduationCap size={40} strokeWidth={1}/><div><h3>Wolkite University</h3><p>Information Technology</p><p className="muted">Expected graduation: 2027</p></div></div></Reveal></Section>
      <Section id="certificates" title="Certificates"><div className="cards two">{certificates.map((c,i)=><Reveal key={c.title} delay={i*80}><a className="card cert" href={c.image} target="_blank" rel="noreferrer"><img src={c.image} alt={c.title+' certificate awarded to Iman Suleyman'} loading="lazy"/><h3>{c.title}</h3><p className="muted">{c.info}</p></a></Reveal>)}</div></Section>
      <Contact/>
    </main>
    <footer className="wrap muted">© {new Date().getFullYear()} Iman Suleyman</footer>
  </>
}
