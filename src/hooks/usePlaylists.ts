import {useEffect,useState} from 'react'
import type {Track} from '../services/jamendo'
export type Playlist={id:string;name:string;tracks:Track[]}
export function usePlaylists(){
  const [lists,setLists]=useState<Playlist[]>(()=>{try{return JSON.parse(localStorage.getItem('cw:lists')||'[]')}catch{return []}})
  useEffect(()=>{localStorage.setItem('cw:lists',JSON.stringify(lists))},[lists])
  return {lists,
    create:(name:string,first?:Track)=>{setLists(l=>[...l,{id:Date.now().toString(36),name:name.trim()||'My playlist',tracks:first?[first]:[]}])},
    remove:(id:string)=>setLists(l=>l.filter(p=>p.id!==id)),
    add:(id:string,t:Track)=>setLists(l=>l.map(p=>p.id===id&&!p.tracks.some(x=>x.id===t.id)?{...p,tracks:[...p.tracks,t]}:p)),
    removeTrack:(id:string,tid:string)=>setLists(l=>l.map(p=>p.id===id?{...p,tracks:p.tracks.filter(x=>x.id!==tid)}:p))}
}
export type Playlists=ReturnType<typeof usePlaylists>
