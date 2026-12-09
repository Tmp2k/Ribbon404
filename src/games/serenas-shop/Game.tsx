import {useEffect,useRef,useState} from 'react'
import {Link} from '@tanstack/react-router'
import {useAudio} from '../../shared/audio/audio'
import {Avatar,Bow} from './Art'
import World,{aisles} from './World'
import {items,find,wear,key,type Save} from './catalog'
import './shop.css'

const symbols={dress:'👗',bow:'🎀',bag:'👜',blush:'🌸',hair:'🫧',glow:'🧴'}
function Ribbon(){return <svg viewBox="-23 -14 50 37" aria-hidden="true"><Bow/></svg>}
export default function Game(){
 const [save,setSave]=useState<Save|null>(()=>{try{return JSON.parse(localStorage.getItem(key)||'null')}catch{return null}})
 const [chosen,choose]=useState('rose'),[panel,show]=useState(''),[cart,trolley]=useState(false),[basket,setBasket]=useState<string[]>([]),[preview,tryLook]=useState<string[]|null>(null),[message,say]=useState(''),[scan,setScan]=useState(-1),[drag,setDrag]=useState(''),[awake,wake]=useState(false),[hidden,setHidden]=useState(document.hidden)
 const {muted,toggleMute}=useAudio(),audio=useRef<AudioContext|null>(null),bin=useRef<HTMLButtonElement>(null),start=useRef({x:0,y:0})
 const total=basket.reduce((s,id)=>s+find(id).price,0)
 useEffect(()=>{if(save)try{localStorage.setItem(key,JSON.stringify(save))}catch{/* Session play is available. */}},[save])
 useEffect(()=>{const change=()=>setHidden(document.hidden);document.addEventListener('visibilitychange',change);return()=>document.removeEventListener('visibilitychange',change)},[])
 function unlock(){if(!audio.current&&window.AudioContext)audio.current=new AudioContext();wake(true);if(!muted&&!document.hidden)void audio.current?.resume().catch(()=>{})}
 function note(hz:number,length=.12,volume=.035){const ctx=audio.current;if(!ctx||muted||hidden||ctx.state!=='running')return
 const osc=ctx.createOscillator(),gain=ctx.createGain();osc.frequency.value=hz;gain.gain.setValueAtTime(.001,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(volume,ctx.currentTime+.025);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+length);osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+length)}
 useEffect(()=>{const ctx=audio.current;if(!ctx)return;if(muted||hidden){void ctx.suspend();return}void ctx.resume().catch(()=>{})
 if(save?.room!=='shop'||!awake)return
 let n=0;const timer=window.setInterval(()=>note([523,659,784,659,587,698,880,698][n++%8],.8,.012),940);return()=>clearInterval(timer)},[muted,hidden,awake,save?.room])
 useEffect(()=>()=>{void audio.current?.close()},[])
 function open(name:string){
   unlock()
   if(name==='Bedroom'){room('home');return}
   say('');setDrag('');tryLook(null);show(name)
 }
 function close(){show('');say('');tryLook(null);setDrag('')}
 function add(id:string){if(!save)return;if(!cart){say('Collect a pink trolley first.');return}if(basket.includes(id)||save.owned.includes(id))return
 setBasket(prev=>prev.includes(id)?prev:[...prev,id]);note(784);say(find(id).name+' added.')}
 useEffect(()=>{if(scan<0||!save||hidden)return
 const timer=window.setTimeout(()=>{if(scan<basket.length){note(1046);setScan(scan+1)}else{
 const purchased=[...basket];setSave(prev=>prev&&({...prev,stars:prev.stars-total,owned:[...prev.owned,...purchased]}));setBasket([]);setScan(-1);show('Receipt');say('Such lovely choices! Enjoy your new treasures.')}},450)
 return()=>clearTimeout(timer)},[scan,hidden,basket,total,save,muted])
 function room(next:'shop'|'home'){setSave(prev=>prev&&({...prev,room:next}));setBasket([]);trolley(false);close()}
 const shopping=!!aisles[panel],fitting=panel==='Mirror'||panel==='Dressing room',storage=panel==='Wardrobe'||panel==='Vanity'
 const list=!save?[]:shopping?items.filter(i=>aisles[panel].includes(i.kind)):fitting?(panel==='Mirror'?save.owned:[...save.owned,...basket]).map(find):storage?save.owned.map(find).filter(i=>(['dress','bow','bag'].includes(i.kind))===(panel==='Wardrobe')):[]
 return <main className="ss" onPointerDownCapture={unlock}>
 <header><span className="ss-brand"><Ribbon/> Serena’s Shop</span><div>{save&&<b>★ {save.stars.toLocaleString()}</b>}<button onClick={toggleMute}>♫ {muted?'Off':'On'}</button><Link to="/">Exit</Link></div></header>
 {!save?<section className="ss-book"><div className="ss-awning"/><div className="ss-tag">STARTER CATALOGUE</div><h1>Serena’s Shop</h1><p>Pick your first outfit for a day at the boutique.</p><div className="ss-starters">{items.slice(0,3).map((i,n)=><button key={i.id} aria-pressed={chosen===i.id} className={'ss-card tone'+n} onClick={()=>{choose(i.id);note(660)}}><div className="ss-portrait"><span aria-hidden="true">✧</span><Avatar look={[i.id]}/><i aria-hidden="true">✧</i></div><strong>{i.name}</strong><small>{chosen===i.id?'♥ Selected':'Choose outfit'}</small></button>)}</div><button className="ss-primary" onClick={()=>{unlock();setSave({stars:1000,owned:[chosen],look:[chosen],stored:[],room:'shop'})}}>Enter the boutique →</button></section>:<>
 <World key={save.room} look={save.look} bedroom={save.room==='home'} cart={cart} open={open} stopped={!!panel||hidden}/>
 <footer><span>{save.room==='home'?'My bedroom':'Serena’s boutique'} · <span className="ss-keyhint">WASD to walk · </span>{save.room==='home'?'Tap the furniture':'Tap a station'}</span>{save.room==='shop'&&<button onClick={()=>open('Pink trolley')}>🛒 {basket.length}</button>}</footer>
 {panel&&<div className="ss-veil"><section className="ss-sheet" role="dialog" aria-modal="true" aria-label={panel}><div className="ss-sheethead"><h2>{panel}</h2>{scan<0&&panel!=='Receipt'&&<button aria-label="Close" onClick={close}>×</button>}</div>
 {shopping&&<p>Drag a find to your trolley, or tap it to add.</p>}
 {(fitting||panel==='Cashier'||panel==='Receipt')&&<div className="ss-fitting"><Avatar look={preview||save.look} clerk={!fitting}/>{!fitting&&<p className="ss-bubble">{panel==='Receipt'?message:scan>=0?'Beep! '+find(basket[Math.min(scan,basket.length-1)]).name:'Welcome, lovely! Ready to check out?'}</p>}</div>}
 {fitting&&<p>{panel==='Mirror'?'Choose your look for today.':'Try on your trolley finds before paying.'}</p>}
 {storage&&<p>Choose an item to store it here or take it out.</p>}
 {list.length>0&&<div className="ss-products">{list.map(i=><button key={i.id} disabled={shopping&&(save.owned.includes(i.id)||basket.includes(i.id))} style={{touchAction:shopping?'none':undefined}} onPointerDown={e=>{if(!shopping)return;start.current={x:e.clientX,y:e.clientY};setDrag(i.id);note(520);e.currentTarget.setPointerCapture(e.pointerId)}} onPointerCancel={()=>setDrag('')} onPointerUp={e=>{if(!shopping)return;setDrag('');const target=bin.current?.getBoundingClientRect();if(target&&e.clientX>=target.left&&e.clientX<=target.right&&e.clientY>=target.top&&e.clientY<=target.bottom||Math.hypot(e.clientX-start.current.x,e.clientY-start.current.y)<9)add(i.id)}} onClick={e=>{if(shopping){if(e.detail===0)add(i.id)}else if(fitting){tryLook(wear(preview||save.look,i.id));note(700)}else{setSave({...save,stored:save.stored.includes(i.id)?save.stored.filter(x=>x!==i.id):[...save.stored,i.id]})}}}><span style={{background:i.color+'55'}}>{symbols[i.kind]}</span><strong>{i.name}</strong><small>{shopping?(save.owned.includes(i.id)?'Owned':basket.includes(i.id)?'In trolley':'★ '+i.price):storage?(save.stored.includes(i.id)?'Stored here':'Put away'):(preview||save.look).includes(i.id)?'Wearing':i.kind}</small></button>)}</div>}
 {shopping&&<button ref={bin} className={'ss-bin '+(drag?'active':'')} onClick={()=>{if(!cart){trolley(true);say('Your pink trolley is ready.')}else open('Pink trolley')}}>{!cart?'Collect pink trolley':drag?'Drop here':'View pink trolley'} · {basket.length}</button>}
 {panel==='Pink trolley'&&<>{!cart?<button className="ss-primary" onClick={()=>{trolley(true);note(784);close()}}>Collect pink trolley</button>:<><p>{basket.length?'Tap an item to put it back.':'Your trolley is ready. Visit an aisle to pick out a find.'}</p>{basket.map(id=><button key={id} onClick={()=>setBasket(basket.filter(x=>x!==id))}>{find(id).name} ×</button>)}<p>Total ★ {total}</p></>}</>}
 {panel==='Cashier'&&<><p>{basket.length} items · Total ★ {total}</p><button className="ss-primary" disabled={!basket.length||total>save.stars||scan>=0} onClick={()=>setScan(0)}>{scan>=0?'Scanning…':total>save.stars?'More stars needed':'Pay with stars'}</button></>}
 {panel==='Receipt'&&<><button onClick={()=>room('shop')}>Shop again</button> <button className="ss-primary" onClick={()=>room('home')}>Go to bedroom</button></>}
 {panel==='Boutique'&&<button className="ss-primary" onClick={()=>room('shop')}>Visit boutique</button>}
 {fitting&&<button className="ss-primary" onClick={()=>{if(preview&&panel==='Mirror')setSave({...save,look:preview});close()}}>{panel==='Mirror'?'Wear this look':'Finish trying on'}</button>}
 {message&&panel!=='Receipt'&&<p role="status">{message}</p>}
 </section></div>}</>}
 </main>
}
