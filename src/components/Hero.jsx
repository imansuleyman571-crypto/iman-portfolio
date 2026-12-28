import {Github,Linkedin,Download,ArrowDown} from 'lucide-react'
import {useTyping} from '../hooks'
import {links,photo} from '../data'
const words=['Creative Web Developer.','Frontend Developer.','Future Full-Stack Developer.']
export const Socials=()=><div className="row">
  <a className="icon" href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
  <a className="icon" href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
</div>
export default function Hero(){
  const typed=useTyping(words)
  return <section id="home" className="hero">
    <div className="grid-bg" aria-hidden="true"/>
    <div className="wrap hero-in">
      <div>
        <h1>Hello, I’m<br/>Iman Suleyman.</h1>
        <p className="typed" aria-label={words[0]}><span aria-hidden="true">{typed}<i/></span></p>
        <p className="muted">I build modern, responsive, and user-friendly digital experiences using React.js and JavaScript.</p>
        <div className="row">
          <a className="btn solid" href="#projects">View Projects <ArrowDown size={16}/></a>
          <a className="btn" href="/Iman-Suleyman-CV.pdf" download><Download size={16}/> Download CV</a>
          <Socials/>
        </div>
      </div>
      <div className="portrait">{photo?<img src={photo} alt="Iman Suleyman"/>:<span role="img" aria-label="Iman Suleyman initials">IS</span>}</div>
    </div>
  </section>
}
