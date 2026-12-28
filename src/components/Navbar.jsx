import {useEffect,useState} from 'react'
import {Menu,X,Sun,Moon,ArrowUp} from 'lucide-react'
import {nav} from '../data'
export default function Navbar({theme,toggle}){
  const [open,setOpen]=useState(false),[active,setActive]=useState('home'),[top,setTop]=useState(false)
  useEffect(()=>{
    const scroll=()=>{
      setTop(scrollY>600)
      let cur='home'
      nav.forEach(n=>{const el=document.getElementById(n.toLowerCase());if(el&&el.getBoundingClientRect().top<innerHeight*.4)cur=el.id})
      if(innerHeight+scrollY>=document.body.scrollHeight-4)cur='contact'
      setActive(cur)
    }
    const key=e=>e.key==='Escape'&&setOpen(false)
    addEventListener('scroll',scroll,{passive:true});addEventListener('keydown',key)
    return ()=>{removeEventListener('scroll',scroll);removeEventListener('keydown',key)}
  },[])
  return <>
    <header className="nav">
      <a href="#home" className="logo">IS</a>
      <nav id="menu" aria-label="Main" className={open?'open':''}>
        {nav.map(n=>{const id=n.toLowerCase();return <a key={n} href={'#'+id} aria-current={active===id?'true':undefined} onClick={()=>setOpen(false)}>{n}</a>})}
      </nav>
      <button className="icon" onClick={toggle} aria-label={`Switch to ${theme==='dark'?'light':'dark'} mode`}>{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button>
      <button className="icon burger" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label="Menu">{open?<X size={18}/>:<Menu size={18}/>}</button>
    </header>
    {top&&<button className="icon totop" onClick={()=>scrollTo({top:0,behavior:'smooth'})} aria-label="Back to top"><ArrowUp size={18}/></button>}
  </>
}
