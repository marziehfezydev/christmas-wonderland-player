import {useState} from 'react'
import {motion} from 'framer-motion'
import {ChevronDown,ChevronUp,Disc,Heart,ListMusic,ListPlus,Music2,Pause,Play,Repeat,Repeat1,Shuffle,SkipBack,SkipForward,Volume2,VolumeX,X} from 'lucide-react'
import type {Player} from '../hooks/usePlayer'
import type {Track} from '../services/jamendo'
import LyricsView from './LyricsPanel'
import {Cover,fmt} from './ui'
function QueueView({P}:{P:Player}){
  return <div className="scroll-hide flex-1 overflow-y-auto">{P.queue.map((t,i)=>
    <div key={t.id+i} className={'flex items-center gap-1 rounded-xl p-2 '+(i===P.idx?'bg-gold/10':'')}>
      <button onClick={()=>P.jump(i)} className="flex min-w-0 flex-1 items-center gap-3 text-left"><Cover t={t} className="h-10 w-10 shrink-0 rounded-lg"/>
        <span className="min-w-0"><span className={'block truncate text-sm '+(i===P.idx?'text-gold':'')}>{t.title}</span><span className="block truncate text-xs text-moon/70">{t.artist}</span></span></button>
      <button onClick={()=>P.move(i,-1)} aria-label="Move up" className="p-1.5"><ChevronUp size={16}/></button>
      <button onClick={()=>P.move(i,1)} aria-label="Move down" className="p-1.5"><ChevronDown size={16}/></button>
      <button onClick={()=>P.removeFromQueue(i)} disabled={i===P.idx} aria-label="Remove" className="p-1.5 disabled:opacity-30"><X size={16}/></button></div>)}</div>
}
const B='grid h-11 w-11 place-items-center rounded-full transition hover:bg-white/10'
export default function NowPlaying({P,onClose,onAdd}:{P:Player;onClose:()=>void;onAdd:(t:Track)=>void}){
  const [tab,setTab]=useState<'art'|'lyrics'|'queue'>('art'),t=P.track
  if(!t)return null
  return <motion.div initial={{y:'100%'}} animate={{y:0}} exit={{y:'100%'}} transition={{type:'spring',damping:30,stiffness:260}} className="fixed inset-0 z-40 flex flex-col bg-navy/15 px-6 pb-6 pt-4 backdrop-blur-[2px] [text-shadow:0_1px_8px_rgba(0,0,0,.6)]">
    <div className="mx-auto flex w-full max-w-md items-center justify-between"><button onClick={onClose} aria-label="Close player" className={B}><ChevronDown size={24}/></button><p className="text-xs uppercase tracking-[0.25em] text-moon/70">Now playing</p><span className="w-11"/></div>
    <div className="mx-auto my-3 flex min-h-0 w-full max-w-md flex-1 flex-col">
      {tab==='art'&&<div className="grid flex-1 place-items-center"><Cover t={t} className={'aspect-square w-full max-w-[340px] rounded-3xl shadow-2xl transition-transform duration-700 '+(P.playing?'scale-100':'scale-90')}/></div>}
      {tab==='lyrics'&&<LyricsView P={P}/>}{tab==='queue'&&<QueueView P={P}/>}
    </div>
    <div className="mx-auto w-full max-w-md">
      <div className="flex items-center gap-2"><div className="min-w-0 flex-1"><p className="truncate font-display text-2xl text-warm">{t.title}</p><p className="truncate text-sm text-moon/70">{t.artist}</p></div>
        <button onClick={()=>onAdd(t)} aria-label="Add to playlist" className={B}><ListPlus size={22}/></button>
        <button onClick={()=>P.toggleFav(t)} aria-label="Favorite" className={B+(P.isFav(t.id)?' text-festive':'')}><Heart size={22} fill={P.isFav(t.id)?'currentColor':'none'}/></button></div>
      <div className="mt-2 flex items-center gap-2 text-[11px] text-moon/70"><span className="w-9 text-right">{fmt(P.time)}</span>
        <input type="range" min={0} max={P.dur||0} step={0.1} value={P.time} onChange={e=>P.seek(+e.target.value)} aria-label="Seek" className="h-1 flex-1"/><span className="w-9">{fmt(P.dur)}</span></div>
      <div className="mt-1 flex items-center justify-between">
        <button className={B+(P.shuffle?' text-gold':'')} onClick={P.toggleShuffle} aria-label="Shuffle"><Shuffle size={19}/></button>
        <button className={B} onClick={P.prev} aria-label="Previous"><SkipBack size={26}/></button>
        <button className="grid h-16 w-16 place-items-center rounded-full bg-gold text-navy shadow-lg transition hover:bg-warm" onClick={P.toggle} aria-label={P.playing?'Pause':'Play'}>{P.playing?<Pause size={28}/>:<Play size={28} className="ml-1"/>}</button>
        <button className={B} onClick={P.next} aria-label="Next"><SkipForward size={26}/></button>
        <button className={B+(P.repeat!=='off'?' text-gold':'')} onClick={P.cycleRepeat} aria-label={'Repeat '+P.repeat}>{P.repeat==='one'?<Repeat1 size={19}/>:<Repeat size={19}/>}</button></div>
      <div className="mt-2 flex items-center justify-between">
        <div className="flex">{([['art',Disc,'Cover'],['lyrics',Music2,'Lyrics'],['queue',ListMusic,'Queue']] as const).map(([k,I,l])=><button key={k} onClick={()=>setTab(k)} aria-label={l} className={B+(tab===k?' text-gold':'')}><I size={19}/></button>)}</div>
        <div className="flex items-center"><button className={B} onClick={P.toggleMute} aria-label="Mute">{P.muted||P.volume===0?<VolumeX size={19}/>:<Volume2 size={19}/>}</button>
          <input type="range" min={0} max={1} step={0.01} value={P.muted?0:P.volume} onChange={e=>P.setVolume(+e.target.value)} aria-label="Volume" className="w-20"/></div></div>
    </div>
  </motion.div>
}
