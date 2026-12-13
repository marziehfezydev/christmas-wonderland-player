import {useEffect,useRef,useState} from 'react'
import {motion} from 'framer-motion'
import {X} from 'lucide-react'
import {getLyrics,type Lyrics} from '../services/lrclib'
import type {Player} from '../hooks/usePlayer'
export default function LyricsPanel({P,onClose}:{P:Player;onClose:()=>void}){
  const [L,setL]=useState<Lyrics|null|'loading'>('loading'),box=useRef<HTMLDivElement>(null),t=P.track
  useEffect(()=>{if(!t)return;let live=true;setL('loading');getLyrics(t.artist,t.title,t.duration).then(r=>live&&setL(r));return()=>{live=false}},[t?.id])
  const lines=L&&L!=='loading'?L.synced:null
  const active=lines?Math.max(0,lines.reduce((a:number,l,i)=>P.time>=l.t?i:a,-1)):-1
  useEffect(()=>{box.current?.querySelector('[data-on="1"]')?.scrollIntoView({block:'center',behavior:'smooth'})},[active])
  return <motion.aside initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} exit={{opacity:0,y:30}} className="fixed inset-x-3 top-24 bottom-32 z-20 mx-auto max-w-xl rounded-3xl bg-deep/55 p-6 backdrop-blur-md">
    <button onClick={onClose} aria-label="Close lyrics" className="absolute right-4 top-4 rounded-full p-2 hover:bg-white/10"><X size={18}/></button>
    <div ref={box} className="scroll-hide h-full overflow-y-auto text-center font-display text-2xl leading-relaxed">
      {!t&&<p className="mt-10 text-lg opacity-70">Choose a song to see its lyrics.</p>}
      {t&&L==='loading'&&<p className="opacity-60">Looking for lyrics…</p>}
      {t&&L===null&&<p className="mt-10 text-lg opacity-70">No lyrics found for this song. Enjoy the music under the moon.</p>}
      {lines?.map((l,i)=><p key={i} data-on={i===active?1:0} onClick={()=>P.seek(l.t)} className={'cursor-pointer py-1 transition-all duration-500 '+(i===active?'scale-105 text-warm':'opacity-40')}>{l.text||'♪'}</p>)}
      {L&&L!=='loading'&&!lines&&L.plain&&<p className="whitespace-pre-line text-lg opacity-85">{L.plain}</p>}
    </div>
  </motion.aside>
}
