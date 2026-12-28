import {useEffect,useState} from 'react'
export function useTyping(words){
  const [i,setI]=useState(0),[n,setN]=useState(0),[del,setDel]=useState(false)
  useEffect(()=>{
    const w=words[i]
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){setN(w.length);return}
    const t=setTimeout(()=>{
      if(!del&&n===w.length) setDel(true)
      else if(del&&n===0){setDel(false);setI((i+1)%words.length)}
      else setN(n+(del?-1:1))
    },!del&&n===w.length?1800:del?40:80)
    return ()=>clearTimeout(t)
  },[i,n,del,words])
  return words[i].slice(0,n)
}
export function useTheme(){
  const [theme,set]=useState(()=>{try{return localStorage.getItem('theme')||'dark'}catch{return 'dark'}})
  useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('theme',theme)}catch{}},[theme])
  return [theme,()=>set(t=>t==='dark'?'light':'dark')]
}
