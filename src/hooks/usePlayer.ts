import {useCallback,useEffect,useRef,useState} from 'react'
import type {Track} from '../services/jamendo'
export type Repeat='off'|'all'|'one'
const load=<T,>(k:string,d:T):T=>{try{return JSON.parse(localStorage.getItem(k)||'')}catch{return d}}
export function usePlayer(){
  const [audio]=useState(()=>new Audio())
  const [queue,setQueue]=useState<Track[]>([]),[idx,setIdx]=useState(-1)
  const [playing,setPlaying]=useState(false),[time,setTime]=useState(0),[dur,setDur]=useState(0)
  const [volume,setVolume]=useState<number>(()=>load('cw:vol',0.8)),[muted,setMuted]=useState(false)
  const [shuffle,setShuffle]=useState(false),[repeat,setRepeat]=useState<Repeat>('off')
  const [favs,setFavs]=useState<Track[]>(()=>load('cw:favs',[])),[recent,setRecent]=useState<Track[]>(()=>load('cw:recent',[]))
  const track:Track|undefined=queue[idx]
  const playAt=useCallback((q:Track[],i:number)=>{
    const t=q[i];if(!t)return
    setQueue(q);setIdx(i);audio.src=t.audio;audio.play().catch(()=>{})
    setRecent(r=>[t,...r.filter(x=>x.id!==t.id)].slice(0,20))
  },[audio])
  const step=useCallback((d:number,auto=false)=>{
    if(!queue.length)return
    if(auto&&repeat==='one'){audio.currentTime=0;audio.play();return}
    let n=shuffle?Math.floor(Math.random()*queue.length):idx+d
    if(n>=queue.length){if(repeat==='all'||!auto)n=0;else{setPlaying(false);return}}
    if(n<0)n=queue.length-1
    playAt(queue,n)
  },[queue,idx,shuffle,repeat,audio,playAt])
  const stepRef=useRef(step);stepRef.current=step
  useEffect(()=>{
    const on=(e:string,f:()=>void)=>{audio.addEventListener(e,f);return()=>audio.removeEventListener(e,f)}
    const off=[on('timeupdate',()=>setTime(audio.currentTime)),on('loadedmetadata',()=>setDur(audio.duration)),on('play',()=>setPlaying(true)),on('pause',()=>setPlaying(false)),on('ended',()=>stepRef.current(1,true))]
    return()=>off.forEach(f=>f())
  },[audio])
  useEffect(()=>{audio.volume=volume;audio.muted=muted;localStorage.setItem('cw:vol',JSON.stringify(volume))},[audio,volume,muted])
  useEffect(()=>{localStorage.setItem('cw:favs',JSON.stringify(favs))},[favs])
  useEffect(()=>{localStorage.setItem('cw:recent',JSON.stringify(recent))},[recent])
  const jump=(i:number)=>playAt(queue,i)
  const enqueue=(t:Track)=>setQueue(q=>q.some(x=>x.id===t.id)?q:[...q,t])
  const removeFromQueue=(i:number)=>{if(i===idx)return;setQueue(q=>q.filter((_,k)=>k!==i));if(i<idx)setIdx(x=>x-1)}
  const move=(i:number,d:number)=>{const j=i+d;if(j<0||j>=queue.length)return;setQueue(q=>{const a=[...q];[a[i],a[j]]=[a[j],a[i]];return a});if(idx===i)setIdx(j);else if(idx===j)setIdx(i)}
  return {jump,enqueue,removeFromQueue,move,track,queue,idx,playing,time,dur,volume,muted,shuffle,repeat,favs,recent,playAt,
    toggle:()=>{audio.paused?audio.play().catch(()=>{}):audio.pause()},
    next:()=>step(1),prev:()=>step(-1),seek:(t:number)=>{audio.currentTime=t},
    setVolume,toggleMute:()=>setMuted(m=>!m),toggleShuffle:()=>setShuffle(s=>!s),
    cycleRepeat:()=>setRepeat(r=>r==='off'?'all':r==='all'?'one':'off'),
    isFav:(id:string)=>favs.some(f=>f.id===id),
    toggleFav:(t:Track)=>setFavs(f=>f.some(x=>x.id===t.id)?f.filter(x=>x.id!==t.id):[t,...f])}
}
export type Player=ReturnType<typeof usePlayer>
