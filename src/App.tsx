import {useEffect,useState} from 'react'
import {AnimatePresence} from 'framer-motion'
import {Heart,Pause,Play,Search} from 'lucide-react'
import SantaScene from './scene/SantaScene'
import PlayerBar from './components/PlayerBar'
import LyricsPanel from './components/LyricsPanel'
import {usePlayer} from './hooks/usePlayer'
import {searchTracks,type Track} from './services/jamendo'
const CHIPS=['All','Jazz','Classical','Pop','Choir','Lo-fi']
type Tab='discover'|'favorites'|'recent'
export default function App(){
  const P=usePlayer()
  const [q,setQ]=useState(''),[chip,setChip]=useState('All'),[tab,setTab]=useState<Tab>('discover')
  const [res,setRes]=useState<Track[]>([]),[busy,setBusy]=useState(false),[err,setErr]=useState(''),[lyrics,setLyrics]=useState(false)
  useEffect(()=>{
    const term=q.trim()||(chip==='All'?'':'christmas '+chip.toLowerCase())
    const id=setTimeout(async()=>{
      setBusy(true);setErr('')
      try{setRes(await searchTracks(term))}catch(e:any){setErr(e.message==='NO_KEY'?'NO_KEY':'The music service is not answering right now. Please try again in a moment.');setRes([])}
      finally{setBusy(false)}
    },q?400:0)
    return()=>clearTimeout(id)
  },[q,chip])
  const list=tab==='favorites'?P.favs:tab==='recent'?P.recent:res
  return <>
    <SantaScene playing={P.playing}/>
    <header className="fixed inset-x-0 top-0 z-10 flex items-start justify-start gap-4 px-5 pt-4">
      <label className="flex w-[56vw] max-w-sm items-center gap-2 rounded-full bg-deep/45 px-4 py-2.5 backdrop-blur-md focus-within:ring-2 focus-within:ring-gold"><Search size={16} className="text-moon/70"/>
        <input value={q} onChange={e=>{setQ(e.target.value);setTab('discover')}} placeholder="Songs, artists, albums…" aria-label="Search" className="w-full bg-transparent text-sm outline-none placeholder:text-moon/50"/></label>
    </header>
    <main className="scroll-hide fixed inset-0 mx-auto max-w-5xl overflow-y-auto px-5 pb-48" style={{paddingTop:'max(36vh,230px)',WebkitMaskImage:'linear-gradient(to bottom,transparent 90px,#000 150px)',maskImage:'linear-gradient(to bottom,transparent 90px,#000 150px)'}}>
      <div className="scroll-hide mb-4 flex gap-2 overflow-x-auto">
        {([['discover','Discover'],['favorites','Favorites'],['recent','Recently played']] as [Tab,string][]).map(([k,l])=><button key={k} onClick={()=>setTab(k)} className={'whitespace-nowrap rounded-full px-4 py-1.5 text-sm backdrop-blur-md '+(tab===k?'bg-gold text-navy':'bg-deep/45')}>{l}</button>)}
        {tab==='discover'&&CHIPS.map(c=><button key={c} onClick={()=>{setChip(c);setQ('')}} className={'whitespace-nowrap rounded-full px-3 py-1.5 text-xs backdrop-blur-md '+(chip===c&&!q?'bg-warm/90 text-navy':'bg-deep/30')}>{c}</button>)}
      </div>
      {err==='NO_KEY'&&<p className="rounded-2xl bg-deep/55 p-5 text-sm leading-relaxed backdrop-blur-md">Add your free Jamendo client id: copy <code>.env.example</code> to <code>.env</code> and set <code>VITE_JAMENDO_CLIENT_ID</code> (get it at developer.jamendo.com), then restart <code>npm run dev</code>.</p>}
      {err&&err!=='NO_KEY'&&<p className="rounded-2xl bg-festive/30 p-5 text-sm backdrop-blur-md">{err}</p>}
      {busy&&<p className="text-sm text-moon/70">Gathering songs from the snow…</p>}
      {!busy&&!err&&list.length===0&&<p className="rounded-2xl bg-deep/40 p-5 text-sm text-moon/80 backdrop-blur-md">{tab==='favorites'?'No favorites yet. Tap the heart on a song you love.':tab==='recent'?'Nothing played yet. Pick a song to wake up the night.':'No songs match your search. Try another title or artist.'}</p>}
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4">
        {list.map((t,i)=>{const on=P.track?.id===t.id;return <button key={t.id} onClick={()=>on?P.toggle():P.playAt(list,i)} className={'group rounded-2xl bg-deep/35 p-2.5 text-left shadow-lg backdrop-blur-sm transition hover:-translate-y-1 hover:bg-deep/55 '+(on?'ring-1 ring-gold':'')}>
          <div className="relative mb-2 aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-festive to-deep">{t.cover&&<img src={t.cover} alt="" loading="lazy" className="h-full w-full object-cover"/>}
            <span className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full bg-gold text-navy">{on&&P.playing?<Pause size={16}/>:<Play size={16} className="ml-0.5"/>}</span>
            {P.isFav(t.id)&&<Heart size={14} className="absolute left-2 top-2 text-festive" fill="currentColor"/>}</div>
          <p className="truncate text-sm font-medium">{t.title}</p><p className="truncate text-xs text-moon/70">{t.artist}</p></button>})}
      </div>
    </main>
    <AnimatePresence>{lyrics&&<LyricsPanel P={P} onClose={()=>setLyrics(false)}/>}</AnimatePresence>
    <PlayerBar P={P} onLyrics={()=>setLyrics(l=>!l)}/>
  </>
}
