import type {ComponentType} from 'react'
import {Clock,Heart,Home,Library,Menu,Search,Star,X} from 'lucide-react'
export type View='home'|'search'|'library'
export type LibTab='playlists'|'favorites'|'recent'
export type Go=(v:View,t?:LibTab)=>void
type Nav={view:View;libTab:LibTab;go:Go}
const MAIN=[['home','Home',Home],['search','Search',Search],['library','Library',Library]] as const
export function MenuButton({onClick}:{onClick:()=>void}){
  return <button onClick={onClick} aria-label="Open menu" className="fixed left-3.5 top-3.5 z-20 grid h-11 w-11 place-items-center rounded-full bg-deep/45 backdrop-blur-md lg:hidden"><Menu size={22}/></button>
}
export function BottomNav({view,go}:{view:View;go:Go}){
  return <nav className="fixed bottom-3.5 left-1/2 z-30 flex w-[min(430px,calc(100%-28px))] -translate-x-1/2 gap-1 rounded-[28px] bg-navy/55 p-1.5 shadow-2xl backdrop-blur-md lg:hidden">
    {MAIN.map(([k,l,I])=><button key={k} onClick={()=>go(k)} aria-label={l} className={'flex flex-1 flex-col items-center gap-0.5 rounded-[22px] py-2 text-[11px] transition '+(view===k?'bg-gold/20 text-gold':'text-moon/75')}><I size={22}/>{l}</button>)}
  </nav>
}
function Items({view,libTab,go}:Nav){
  const row=(on:boolean,onClick:()=>void,I:ComponentType<{size?:number}>,l:string)=>
    <button key={l} onClick={onClick} className={'flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-white/10 '+(on?'bg-gold/15 text-gold':'')}><I size={20}/>{l}</button>
  return <>
    {row(view==='home',()=>go('home'),Home,'Home')}
    {row(view==='search',()=>go('search'),Search,'Search')}
    {row(view==='library'&&libTab==='playlists',()=>go('library','playlists'),Library,'Library')}
    <div className="my-3 h-px bg-white/10"/>
    {row(view==='library'&&libTab==='favorites',()=>go('library','favorites'),Heart,'Favorites')}
    {row(view==='library'&&libTab==='recent',()=>go('library','recent'),Clock,'Recently played')}
  </>
}
export function Sidebar(p:Nav){
  return <aside className="fixed inset-y-0 left-0 z-20 hidden w-60 flex-col bg-navy/35 p-4 backdrop-blur-md lg:flex">
    <p className="mb-4 flex items-center gap-2 px-3 font-display text-2xl text-warm"><Star size={18} fill="currentColor"/>Wonderland</p><Items {...p}/></aside>
}
export function Drawer({open,onClose,...p}:Nav&{open:boolean;onClose:()=>void}){
  return <>
    <div onClick={onClose} className={'fixed inset-0 z-40 bg-black/50 transition-opacity lg:hidden '+(open?'opacity-100':'pointer-events-none opacity-0')}/>
    <aside aria-hidden={!open} className={'fixed inset-y-0 left-0 z-50 w-72 max-w-[82vw] bg-navy/80 p-4 pt-5 backdrop-blur-xl transition-transform duration-300 lg:hidden '+(open?'translate-x-0':'-translate-x-full')}>
      <div className="mb-4 flex items-center justify-between px-3"><p className="flex items-center gap-2 font-display text-2xl text-warm"><Star size={18} fill="currentColor"/>Wonderland</p><button onClick={onClose} aria-label="Close menu"><X size={20}/></button></div>
      <Items {...p}/></aside>
  </>
}
