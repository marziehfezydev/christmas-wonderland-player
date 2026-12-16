import {Heart,ListPlus,Pause,Play} from 'lucide-react'
import type {ReactNode} from 'react'
import type {Track} from '../services/jamendo'
import type {Player} from '../hooks/usePlayer'
export const fmt=(s:number)=>isFinite(s)&&s>0?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00'
export function Cover({t,className=''}:{t?:Track;className?:string}){
  return <div className={'overflow-hidden bg-gradient-to-br from-festive to-deep '+className}>{t?.cover&&<img src={t.cover} alt="" loading="lazy" className="h-full w-full object-cover"/>}</div>
}
export function Row({title,children}:{title:string;children:ReactNode}){
  return <section className="mb-7"><h3 className="mb-3 font-display text-2xl text-moon">{title}</h3><div className="scroll-hide -mx-5 flex gap-3.5 overflow-x-auto px-5">{children}</div></section>
}
export function Card({title,sub,t,onClick,playing}:{title:string;sub:string;t?:Track;onClick:()=>void;playing?:boolean}){
  return <button onClick={onClick} className="w-36 shrink-0 rounded-2xl bg-deep/35 p-2.5 text-left backdrop-blur-sm transition hover:-translate-y-1 hover:bg-deep/55 sm:w-40">
    <div className="relative mb-2 aspect-square"><Cover t={t} className="h-full w-full rounded-xl"/>
      {playing!==undefined&&<span className="absolute bottom-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-gold text-navy">{playing?<Pause size={15}/>:<Play size={15} className="ml-0.5"/>}</span>}</div>
    <p className="truncate text-sm font-medium">{title}</p><p className="truncate text-xs text-moon/70">{sub}</p></button>
}
export function TrackRow({t,list,i,P,onAdd,extra}:{t:Track;list:Track[];i:number;P:Player;onAdd:(t:Track)=>void;extra?:ReactNode}){
  const on=P.track?.id===t.id
  return <div className={'flex items-center gap-2 rounded-xl p-2 '+(on?'bg-gold/10':'hover:bg-white/5')}>
    <button onClick={()=>on?P.toggle():P.playAt(list,i)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
      <Cover t={t} className="h-12 w-12 shrink-0 rounded-lg"/>
      <span className="min-w-0"><span className={'block truncate text-sm '+(on?'text-gold':'')}>{t.title}</span><span className="block truncate text-xs text-moon/70">{t.artist}</span></span></button>
    <span className="hidden text-xs text-moon/60 sm:block">{fmt(t.duration)}</span>
    <button onClick={()=>P.toggleFav(t)} aria-label="Favorite" className={'p-2 '+(P.isFav(t.id)?'text-festive':'text-moon/70')}><Heart size={17} fill={P.isFav(t.id)?'currentColor':'none'}/></button>
    <button onClick={()=>onAdd(t)} aria-label="Add to playlist" className="p-2 text-moon/70"><ListPlus size={18}/></button>{extra}</div>
}
export function Notice({err}:{err:string}){
  if(!err)return null
  return <p className="mb-4 rounded-2xl bg-deep/60 p-4 text-sm leading-relaxed backdrop-blur-md">{err==='NO_KEY'?'Add your Jamendo client id in the .env file (VITE_JAMENDO_CLIENT_ID) and restart the app.':'The music service is not answering right now. Please try again in a moment.'}</p>
}
