import {useEffect,useRef,useState} from 'react'
export function Reveal({children,delay=0,className=''}){
  const ref=useRef(),[on,set]=useState(false)
  useEffect(()=>{
    const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){set(true);o.disconnect()}},{threshold:.12})
    o.observe(ref.current);return ()=>o.disconnect()
  },[])
  return <div ref={ref} className={`reveal ${on?'in':''} ${className}`} style={{transitionDelay:delay+'ms'}}>{children}</div>
}
export default function Section({id,title,children}){
  return <section id={id} aria-labelledby={id+'-h'} className="wrap section"><Reveal><h2 id={id+'-h'}>{title}</h2></Reveal>{children}</section>
}
