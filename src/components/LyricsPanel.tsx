import {useEffect,useRef,useState} from 'react'
import {getLyrics,type Lyrics} from '../services/lrclib'
import type {Player} from '../hooks/usePlayer'
export default function LyricsView({P}:{P:Player}){
  const [L,setL]=useState<Lyrics|null|'loading'>('loading'),box=useRef<HTMLDivElement>(null),t=P.track
  useEffect(()=>{if(!t)return;let live=true;setL('loading');getLyrics(t.artist,t.title,t.duration).then(r=>live&&setL(r));return()=>{live=false}},[t?.id])
  const lines=L&&L!=='loading'?L.synced:null
  const active=lines?Math.max(0,lines.reduce((a:number,l,i)=>P.time>=l.t?i:a,-1)):-1
  useEffect(()=>{box.current?.querySelector('[data-on="1"]')?.scrollIntoView({block:'center',behavior:'smooth'})},[active])
  return <div ref={box} className="scroll-hide flex-1 overflow-y-auto text-center font-display text-2xl leading-relaxed">
    {L==='loading'&&<p className="mt-10 opacity-60">Looking for lyrics…</p>}
    {L===null&&<p className="mt-10 text-lg opacity-70">No lyrics found for this song. Enjoy the music under the moon.</p>}
    {lines?.map((l,i)=><p key={i} data-on={i===active?1:0} onClick={()=>P.seek(l.t)} className={'cursor-pointer py-1 transition-all duration-500 '+(i===active?'scale-105 text-warm':'opacity-40')}>{l.text||'♪'}</p>)}
    {L&&L!=='loading'&&!lines&&L.plain&&<p className="whitespace-pre-line text-lg opacity-85">{L.plain}</p>}
  </div>
}
