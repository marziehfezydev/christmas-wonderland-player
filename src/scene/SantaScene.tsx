import {useEffect,useRef} from 'react'
import {createScene} from './scene.js'
export default function SantaScene({playing}:{playing:boolean}){
  const c=useRef<HTMLCanvasElement>(null),p=useRef(playing);p.current=playing
  useEffect(()=>createScene(c.current,()=>p.current),[])
  return <canvas ref={c} aria-hidden className="fixed inset-0 h-full w-full"/>
}
