export type Line={t:number;text:string}
export type Lyrics={synced:Line[]|null;plain:string|null}
const parse=(s:string):Line[]=>s.split('\n').map(l=>{const m=l.match(/^\[(\d+):(\d+(?:\.\d+)?)\]\s*(.*)$/);return m?{t:+m[1]*60+ +m[2],text:m[3]}:null}).filter(Boolean) as Line[]
const pack=(d:any):Lyrics=>({synced:d.syncedLyrics?parse(d.syncedLyrics):null,plain:d.plainLyrics??null})
export async function getLyrics(artist:string,title:string,duration:number):Promise<Lyrics|null>{
  try{
    const r=await fetch('https://lrclib.net/api/get?'+new URLSearchParams({artist_name:artist,track_name:title,duration:String(Math.round(duration))}))
    if(r.ok)return pack(await r.json())
    const s=await fetch('https://lrclib.net/api/search?q='+encodeURIComponent(artist+' '+title))
    const l=await s.json();return l[0]?pack(l[0]):null
  }catch{return null}
}
