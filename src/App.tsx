import {useState} from 'react'
import {AnimatePresence} from 'framer-motion'
import {ArrowLeft,Home as HomeIcon,Library as LibIcon,Play,Plus,Search,Trash2,X} from 'lucide-react'
import SantaScene from './scene/SantaScene'
import MiniPlayer from './components/MiniPlayer'
import NowPlaying from './components/NowPlaying'
import {Card,Cover,Notice,Row,TrackRow} from './components/ui'
import {usePlayer,type Player} from './hooks/usePlayer'
import {usePlaylists,type Playlists} from './hooks/usePlaylists'
import {useTracks} from './hooks/useTracks'
import type {Track} from './services/jamendo'
type Add=(t:Track)=>void
const greet=()=>{const h=new Date().getHours();return h<12?'Good morning':h<18?'Good afternoon':'Good evening'}
function Feed({title,q,P}:{title:string;q:string;P:Player}){
  const {tracks,busy,err}=useTracks(q)
  if(err)return q===''?<Notice err={err}/>:null
  return <Row title={title}>{busy?<p className="text-sm text-moon/60">Gathering songs from the snow…</p>:tracks.slice(0,12).map((t,i)=><Card key={t.id} t={t} title={t.title} sub={t.artist} playing={P.track?.id===t.id&&P.playing} onClick={()=>P.track?.id===t.id?P.toggle():P.playAt(tracks,i)}/>)}</Row>
}
function Home({P,L,openList}:{P:Player;L:Playlists;openList:(id:string)=>void}){
  return <>
    <h2 className="mb-6 font-display text-4xl text-warm drop-shadow">{greet()}</h2>
    <Feed title="Featured Christmas music" q="" P={P}/>
    {P.recent.length>0&&<Row title="Recently played">{P.recent.map((t,i)=><Card key={t.id} t={t} title={t.title} sub={t.artist} onClick={()=>P.playAt(P.recent,i)}/>)}</Row>}
    {L.lists.length>0&&<Row title="Your playlists">{L.lists.map(p=><Card key={p.id} t={p.tracks[0]} title={p.name} sub={p.tracks.length+' songs'} onClick={()=>openList(p.id)}/>)}</Row>}
    <Feed title="Jazz by the fireplace" q="christmas jazz" P={P}/>
    <Feed title="Cozy lo-fi evenings" q="christmas lofi" P={P}/>
  </>
}
function SearchView({P,onAdd}:{P:Player;onAdd:Add}){
  const [q,setQ]=useState(''),[chip,setChip]=useState('')
  const r=useTracks(q.trim()||'christmas '+chip,q?400:0)
  return <>
    <label className="mb-4 flex items-center gap-2 rounded-full bg-deep/50 px-4 py-3 backdrop-blur-md focus-within:ring-2 focus-within:ring-gold"><Search size={18} className="text-moon/70"/>
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Songs, artists, albums…" aria-label="Search" className="w-full bg-transparent outline-none placeholder:text-moon/50"/></label>
    <div className="scroll-hide mb-4 flex gap-2 overflow-x-auto">{['','jazz','classical','pop','choir','lofi'].map(c=><button key={c} onClick={()=>{setChip(c);setQ('')}} className={'whitespace-nowrap rounded-full px-4 py-1.5 text-sm backdrop-blur-md '+(chip===c&&!q?'bg-gold text-navy':'bg-deep/45')}>{c||'All'}</button>)}</div>
    <Notice err={r.err}/>{r.busy&&<p className="text-sm text-moon/70">Searching…</p>}
    {!r.busy&&!r.err&&r.tracks.length===0&&<p className="rounded-2xl bg-deep/45 p-5 text-sm text-moon/80 backdrop-blur-md">No songs match your search. Try another title or artist.</p>}
    {r.tracks.map((t,i)=><TrackRow key={t.id} t={t} list={r.tracks} i={i} P={P} onAdd={onAdd}/>)}
  </>
}
function Library({P,L,open,setOpen,onAdd}:{P:Player;L:Playlists;open:string|null;setOpen:(id:string|null)=>void;onAdd:Add}){
  const [tab,setTab]=useState<'playlists'|'favorites'|'recent'>('playlists'),[name,setName]=useState('')
  const pl=L.lists.find(p=>p.id===open)
  if(pl)return <>
    <button onClick={()=>setOpen(null)} className="mb-3 flex items-center gap-1 text-sm text-moon/80"><ArrowLeft size={16}/> Library</button>
    <div className="mb-5 flex items-end gap-4"><Cover t={pl.tracks[0]} className="h-28 w-28 shrink-0 rounded-2xl shadow-xl"/><div className="min-w-0"><h2 className="truncate font-display text-3xl text-warm">{pl.name}</h2><p className="text-sm text-moon/70">{pl.tracks.length} songs</p></div></div>
    <div className="mb-4 flex gap-3"><button disabled={!pl.tracks.length} onClick={()=>P.playAt(pl.tracks,0)} className="flex items-center gap-2 rounded-full bg-gold px-5 py-2 text-sm font-medium text-navy disabled:opacity-40"><Play size={16}/> Play</button>
      <button onClick={()=>{L.remove(pl.id);setOpen(null)}} className="flex items-center gap-2 rounded-full bg-deep/50 px-4 py-2 text-sm backdrop-blur-md"><Trash2 size={15}/> Delete</button></div>
    {pl.tracks.length===0&&<p className="rounded-2xl bg-deep/45 p-5 text-sm text-moon/80 backdrop-blur-md">This playlist is empty. Tap the + icon on any song to add it here.</p>}
    {pl.tracks.map((t,i)=><TrackRow key={t.id} t={t} list={pl.tracks} i={i} P={P} onAdd={onAdd} extra={<button onClick={()=>L.removeTrack(pl.id,t.id)} aria-label="Remove from playlist" className="p-2 text-moon/70"><X size={17}/></button>}/>)}
  </>
  const empty=(m:string)=><p className="rounded-2xl bg-deep/45 p-5 text-sm text-moon/80 backdrop-blur-md">{m}</p>
  const list=tab==='favorites'?P.favs:P.recent
  return <>
    <h2 className="mb-4 font-display text-4xl text-warm">Your library</h2>
    <div className="mb-4 flex gap-2">{(['playlists','favorites','recent'] as const).map(k=><button key={k} onClick={()=>setTab(k)} className={'rounded-full px-4 py-1.5 text-sm capitalize backdrop-blur-md '+(tab===k?'bg-gold text-navy':'bg-deep/45')}>{k}</button>)}</div>
    {tab==='playlists'?<>
      <form onSubmit={e=>{e.preventDefault();if(name.trim()){L.create(name);setName('')}}} className="mb-4 flex gap-2"><input value={name} onChange={e=>setName(e.target.value)} placeholder="New playlist name" aria-label="New playlist name" className="min-w-0 flex-1 rounded-full bg-deep/50 px-4 py-2.5 text-sm outline-none backdrop-blur-md focus:ring-2 focus:ring-gold"/><button aria-label="Create playlist" className="grid h-10 w-10 place-items-center rounded-full bg-gold text-navy"><Plus size={20}/></button></form>
      {L.lists.length===0?empty('No playlists yet. Name one above to start collecting your favorite Christmas songs.'):<div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">{L.lists.map(p=><Card key={p.id} t={p.tracks[0]} title={p.name} sub={p.tracks.length+' songs'} onClick={()=>setOpen(p.id)}/>)}</div>}
    </>:list.length===0?empty(tab==='favorites'?'No favorites yet. Tap the heart on a song you love.':'Nothing played yet. Pick a song to wake up the night.'):list.map((t,i)=><TrackRow key={t.id} t={t} list={list} i={i} P={P} onAdd={onAdd}/>)}
  </>
}
function AddModal({t,L,onClose}:{t:Track;L:Playlists;onClose:()=>void}){
  const [name,setName]=useState('')
  return <div className="fixed inset-0 z-50 grid place-items-end bg-black/50 sm:place-items-center" onClick={onClose}>
    <div onClick={e=>e.stopPropagation()} className="w-full max-w-sm rounded-t-3xl bg-deep/90 p-5 backdrop-blur-xl sm:rounded-3xl">
      <div className="mb-3 flex items-center justify-between"><h3 className="font-display text-2xl text-warm">Add to playlist</h3><button onClick={onClose} aria-label="Close"><X size={20}/></button></div>
      <div className="scroll-hide max-h-52 overflow-y-auto">{L.lists.map(p=><button key={p.id} onClick={()=>{L.add(p.id,t);onClose()}} className="flex w-full items-center justify-between rounded-xl p-3 text-left hover:bg-white/5"><span className="truncate">{p.name}</span><span className="text-xs text-moon/60">{p.tracks.some(x=>x.id===t.id)?'Added':p.tracks.length+' songs'}</span></button>)}</div>
      <form onSubmit={e=>{e.preventDefault();L.create(name||'My playlist',t);onClose()}} className="mt-3 flex gap-2"><input value={name} onChange={e=>setName(e.target.value)} placeholder="New playlist name" aria-label="New playlist name" className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold"/><button className="rounded-full bg-gold px-4 text-sm font-medium text-navy">Create</button></form>
    </div></div>
}
export default function App(){
  const P=usePlayer(),L=usePlaylists()
  const [view,setView]=useState<'home'|'search'|'library'>('home'),[full,setFull]=useState(false),[open,setOpen]=useState<string|null>(null),[addT,setAddT]=useState<Track|null>(null)
  const nav=([['home','Home',HomeIcon],['search','Search',Search],['library','Library',LibIcon]] as const)
  return <>
    <SantaScene playing={P.playing}/>
    <main className="scroll-hide fixed inset-0 mx-auto max-w-5xl overflow-y-auto px-5" style={{paddingTop:'max(30vh,190px)',paddingBottom:230,WebkitMaskImage:'linear-gradient(to bottom,transparent 40px,#000 110px)',maskImage:'linear-gradient(to bottom,transparent 40px,#000 110px)'}}>
      {view==='home'&&<Home P={P} L={L} openList={id=>{setOpen(id);setView('library')}}/>}
      {view==='search'&&<SearchView P={P} onAdd={setAddT}/>}
      {view==='library'&&<Library P={P} L={L} open={open} setOpen={setOpen} onAdd={setAddT}/>}
    </main>
    <MiniPlayer P={P} onOpen={()=>setFull(true)}/>
    <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-around bg-navy/60 pb-[env(safe-area-inset-bottom)] backdrop-blur-md">
      {nav.map(([k,l,I])=><button key={k} onClick={()=>{setView(k);if(k==='library')setOpen(null)}} aria-label={l} className={'flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] '+(view===k?'text-gold':'text-moon/70')}><I size={21}/>{l}</button>)}
    </nav>
    <AnimatePresence>{full&&P.track&&<NowPlaying P={P} onClose={()=>setFull(false)} onAdd={setAddT}/>}</AnimatePresence>
    {addT&&<AddModal t={addT} L={L} onClose={()=>setAddT(null)}/>}
  </>
}
