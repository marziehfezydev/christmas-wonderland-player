import {Heart,Music2,Pause,Play,Repeat,Repeat1,Shuffle,SkipBack,SkipForward,Volume2,VolumeX} from 'lucide-react'
import type {Player} from '../hooks/usePlayer'
const fmt=(s:number)=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00'
const B='grid h-10 w-10 place-items-center rounded-full transition hover:bg-white/10'
export default function PlayerBar({P,onLyrics}:{P:Player;onLyrics:()=>void}){
  const t=P.track
  return <div className="fixed inset-x-3 bottom-3 z-30 mx-auto max-w-4xl rounded-3xl bg-navy/45 px-4 pb-3 pt-3 shadow-2xl backdrop-blur-md">
    <div className="flex items-center gap-3">
      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-festive to-deep">{t?.cover&&<img src={t.cover} alt="" className="h-full w-full object-cover"/>}</div>
      <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{t?.title??'Pick a song'}</p><p className="truncate text-xs text-moon/70">{t?.artist??'Search or choose from the grid'}</p></div>
      <div className="flex items-center">
        <button className={B+(P.shuffle?' text-gold':'')} onClick={P.toggleShuffle} aria-label="Shuffle"><Shuffle size={17}/></button>
        <button className={B} onClick={P.prev} aria-label="Previous"><SkipBack size={20}/></button>
        <button className="grid h-12 w-12 place-items-center rounded-full bg-gold text-navy transition hover:bg-warm" onClick={P.toggle} aria-label={P.playing?'Pause':'Play'}>{P.playing?<Pause size={22}/>:<Play size={22} className="ml-0.5"/>}</button>
        <button className={B} onClick={P.next} aria-label="Next"><SkipForward size={20}/></button>
        <button className={B+(P.repeat!=='off'?' text-gold':'')} onClick={P.cycleRepeat} aria-label={'Repeat '+P.repeat}>{P.repeat==='one'?<Repeat1 size={17}/>:<Repeat size={17}/>}</button>
      </div>
      <div className="hidden items-center sm:flex">
        {t&&<button className={B+(P.isFav(t.id)?' text-festive':'')} onClick={()=>P.toggleFav(t)} aria-label="Favorite"><Heart size={18} fill={P.isFav(t.id)?'currentColor':'none'}/></button>}
        <button className={B} onClick={onLyrics} aria-label="Lyrics"><Music2 size={18}/></button>
        <button className={B} onClick={P.toggleMute} aria-label="Mute">{P.muted||P.volume===0?<VolumeX size={18}/>:<Volume2 size={18}/>}</button>
        <input type="range" min={0} max={1} step={0.01} value={P.muted?0:P.volume} onChange={e=>P.setVolume(+e.target.value)} aria-label="Volume" className="w-20"/>
      </div>
    </div>
    <div className="mt-2 flex items-center gap-2 text-[11px] text-moon/70"><span className="w-9 text-right">{fmt(P.time)}</span>
      <input type="range" min={0} max={P.dur||0} step={0.1} value={P.time} onChange={e=>P.seek(+e.target.value)} aria-label="Seek" className="h-1 flex-1"/><span className="w-9">{fmt(P.dur)}</span>
      <button className="sm:hidden" onClick={onLyrics} aria-label="Lyrics"><Music2 size={16}/></button></div>
  </div>
}
