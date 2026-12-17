import {Heart,Pause,Play,SkipForward} from 'lucide-react'
import type {MouseEvent} from 'react'
import type {Player} from '../hooks/usePlayer'
import {Cover} from './ui'
const s=(f:()=>void)=>(e:MouseEvent)=>{e.stopPropagation();f()}
export default function MiniPlayer({P,onOpen}:{P:Player;onOpen:()=>void}){
  const t=P.track
  if(!t)return null
  return <div role="button" tabIndex={0} aria-label="Open player" onClick={onOpen} onKeyDown={e=>e.key==='Enter'&&onOpen()} className="fixed inset-x-3 bottom-[88px] lg:bottom-4 lg:left-64 z-30 mx-auto max-w-3xl cursor-pointer overflow-hidden rounded-2xl bg-navy/45 shadow-2xl backdrop-blur-md">
    <div className="flex items-center gap-3 p-2.5">
      <Cover t={t} className="h-11 w-11 shrink-0 rounded-lg"/>
      <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{t.title}</p><p className="truncate text-xs text-moon/70">{t.artist}</p></div>
      <button onClick={s(()=>P.toggleFav(t))} aria-label="Favorite" className={'p-2 '+(P.isFav(t.id)?'text-festive':'text-moon/70')}><Heart size={18} fill={P.isFav(t.id)?'currentColor':'none'}/></button>
      <button onClick={s(P.toggle)} aria-label={P.playing?'Pause':'Play'} className="grid h-10 w-10 place-items-center rounded-full bg-gold text-navy">{P.playing?<Pause size={18}/>:<Play size={18} className="ml-0.5"/>}</button>
      <button onClick={s(P.next)} aria-label="Next" className="p-2"><SkipForward size={19}/></button>
    </div>
    <div className="h-0.5 bg-white/10"><div className="h-full bg-gold" style={{width:(P.dur?P.time/P.dur*100:0)+'%'}}/></div>
  </div>
}
