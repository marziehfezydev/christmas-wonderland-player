export type Track={id:string;title:string;artist:string;album:string;duration:number;audio:string;cover:string}
const KEY=import.meta.env.VITE_JAMENDO_CLIENT_ID as string|undefined
export const hasKey=!!KEY&&KEY!=='your_client_id_here'
export async function searchTracks(q:string):Promise<Track[]>{
  if(!hasKey)throw new Error('NO_KEY')
  const p=new URLSearchParams({client_id:KEY!,format:'json',limit:'24',audioformat:'mp32',imagesize:'300',include:'musicinfo'})
  if(q)p.set('search',q);else{p.set('tags','christmas');p.set('order','popularity_total')}
  const r=await fetch('https://api.jamendo.com/v3.0/tracks/?'+p)
  if(!r.ok)throw new Error('HTTP '+r.status)
  const d=await r.json()
  return (d.results||[]).filter((t:any)=>t.audio&&t.audio_allowed!==false).map((t:any)=>({id:String(t.id),title:t.name,artist:t.artist_name,album:t.album_name,duration:t.duration,audio:t.audio,cover:t.image||t.album_image||''}))
}
