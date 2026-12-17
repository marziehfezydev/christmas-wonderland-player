import {useEffect,useState} from 'react'
import {searchTracks,type Track} from '../services/jamendo'
export function useTracks(q:string,tag='',delay=0){
  const [tracks,setTracks]=useState<Track[]>([]),[busy,setBusy]=useState(true),[err,setErr]=useState('')
  useEffect(()=>{
    let live=true;setBusy(true);setErr('')
    const id=setTimeout(()=>{searchTracks(q,tag).then(r=>live&&setTracks(r)).catch(e=>{if(live){setErr(e.message==='NO_KEY'?'NO_KEY':'OFFLINE');setTracks([])}}).finally(()=>live&&setBusy(false))},delay)
    return()=>{live=false;clearTimeout(id)}
  },[q,tag,delay])
  return {tracks,busy,err}
}
