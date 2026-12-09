import {useEffect,useRef,useState} from 'react'
import Bedroom from './Bedroom'
import Furniture from './Furniture'
import {Doll,Bow,type Motion} from './Art'
export const aisles:Record<string,string[]>={'Clothing':['dress'],'Accessories':['bow','bag'],'Beauty counter':['blush','hair','glow']}
const shop:[string,number,number][]=[['Clothing',140,120],['Accessories',435,120],['Beauty counter',735,120],['Dressing room',137,405],['Pink trolley',440,405],['Cashier',746,405]]
function Shopper({outfit,index,stopped}:{outfit:string[];index:number;stopped:boolean}){
 const [phase,setPhase]=useState(index?2:0)
 const moving=phase%2===1
 useEffect(()=>{
   if(stopped)return
   const timer=window.setTimeout(()=>setPhase(p=>(p+1)%4),moving?3400:1900)
   return ()=>clearTimeout(timer)
 },[phase,moving,stopped])
 const right=phase===1||phase===2
 return <g transform={`translate(${230+320*index} 196) scale(.57)`}>
   <g className="ss-shopper" style={{transform:`translateX(${right?80:-30}px)`,transitionDuration:stopped?'0s':'3.4s'}}>
     <Doll look={outfit} motion={!moving||stopped?'idle':right?'right':'left'} skin={index?'#bc8970':'#f5c9b3'}/>
   </g>
 </g>
}
export default function World({bedroom,look,cart,open,stopped}:{bedroom:boolean;look:string[];cart:boolean;open:(s:string)=>void;stopped:boolean}){
 const [pos,setPos]=useState<{x:number;y:number;motion:Motion}>({x:445,y:bedroom?402:285,motion:'idle'}),keys=useRef(new Set<string>()),view=useRef<HTMLDivElement>(null)
 const [shoppers]=useState(()=>Array.from({length:2},()=>[['mint','lilac','honey','blue'][Math.floor(Math.random()*4)],Math.random()<.5?'purse':'pearl']))
 useEffect(()=>{if(stopped)return
 let frame=0,last=0
 const down=(e:KeyboardEvent)=>{if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(e.key.toLowerCase())){e.preventDefault();keys.current.add(e.key.toLowerCase())}}
 const up=(e:KeyboardEvent)=>keys.current.delete(e.key.toLowerCase())
 const clear=()=>keys.current.clear()
 function tick(now:number){const dt=Math.min((now-last)/1000,.04);last=now
 const k=keys.current,x=Number(k.has('d')||k.has('arrowright'))-Number(k.has('a')||k.has('arrowleft')),y=Number(k.has('s')||k.has('arrowdown'))-Number(k.has('w')||k.has('arrowup'))
 setPos(p=>{
   const idle=()=>p.motion==='idle'?p:{...p,motion:'idle' as const}
   if(!x&&!y)return idle()
   const step=dt*185/Math.hypot(x,y)
   const nx=Math.max(45,Math.min(855,p.x+x*step)),ny=Math.max(bedroom?346:140,Math.min(515,p.y+y*step))
   const blocked=bedroom?nx<315&&ny<434:shop.some(([,sx,sy])=>Math.abs(sx-nx)<97&&ny>sy-70&&ny<sy+35)
   if(blocked||(nx===p.x&&ny===p.y))return idle()
   const motion:Motion=nx!==p.x?(nx<p.x?'left':'right'):(ny<p.y?'up':'down')
   return {x:nx,y:ny,motion}
 })
 frame=requestAnimationFrame(tick)}
 frame=requestAnimationFrame(tick);window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',clear)
 return()=>{clear();cancelAnimationFrame(frame);window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',clear)}
 },[stopped,bedroom])
 useEffect(()=>{const el=view.current;if(el){el.scrollLeft=pos.x*el.scrollWidth/900-el.clientWidth/2;el.scrollTop=pos.y*el.scrollHeight/550-el.clientHeight/2}},[pos,stopped])
 return <><div className="ss-view" ref={view}><svg className="ss-map" viewBox="0 0 900 550" aria-label={bedroom?'Your bedroom':'Boutique floor'}>
 {bedroom?<Bedroom stopped={stopped} onUse={(name,x,y)=>{setPos({x,y,motion:'idle'});open(name)}}/>:<>
 <defs><pattern id="tiles" width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="64" height="64" fill="#fff3e6"/><rect width="32" height="32" fill="#f9e4d7"/><rect x="32" y="32" width="32" height="32" fill="#f9e4d7"/></pattern></defs>
 <rect width="900" height="550" fill="url(#tiles)"/><rect width="900" height="77" fill="#f4cbd2"/>{Array.from({length:15},(_,i)=><rect key={i} x={i*64} width="32" height="77" fill="#fff4e8"/>)}<path d="M0 75h900" stroke="#bd9698" strokeWidth="6"/>
 <g transform="translate(286 57)" role="button" tabIndex={stopped?-1:0} aria-label="Exit shop to bedroom"
    style={{cursor:'pointer'}} onClick={()=>{if(!stopped)open('Bedroom')}}
    onKeyDown={e=>{if(!stopped&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open('Bedroom')}}}>
   <title>Go home and return your trolley</title>
   <Furniture name="Boutique"/>
   <rect x="-35" y="-36" width="70" height="21" rx="6" fill="#fff8ee" stroke="#c79da6"/>
   <text textAnchor="middle" y="-22" fontSize="12" fill="#75495a">Bedroom</text>
 </g>
 {shop.map(([name,x,y])=><g key={name} transform={`translate(${x} ${y})`} role="button" tabIndex={stopped?-1:0} aria-label={name} onClick={()=>{setPos({x,y:y+71,motion:'idle'});open(name)}} onKeyDown={e=>{if(e.key==='Enter'){setPos({x,y:y+71,motion:'idle'});open(name)}}} style={{cursor:'pointer'}}>
 <rect x="-91" y="-57" width="182" height="100" rx="18" fill="#d2ada2"/><rect x="-91" y="-65" width="182" height="98" rx="18" fill={name==='Dressing room'||name==='Mirror'?'#c3dce7':'#fff7e7'} stroke="#c89b9d" strokeWidth="2"/>
 {name==='Cashier'?<g transform="translate(-36 -84) scale(.62)"><Doll clerk look={[]}/></g>:name==='Clothing'?['rose','blue'].map((id,i)=><g key={id} transform={`translate(${-62+i*62} -70) scale(.52)`}><Doll look={[id]} mannequin skin="white"/></g>):<Furniture name={name}/>}
 <rect x="-79" y="22" width="158" height="30" rx="14" fill="#fffaf2" stroke="#ce9dab"/><text textAnchor="middle" y="42" fill="#6b4955" fontSize="17">{name}</text></g>)}
 {shoppers.map((outfit,i)=><Shopper key={i} index={i} outfit={outfit} stopped={stopped}/>)}
 </>}
 <g pointerEvents="none" transform={`translate(${pos.x-36} ${pos.y-95}) scale(.62)`}><Doll look={look} motion={stopped?'idle':pos.motion}/>{cart&&!bedroom&&<g transform="translate(102 107)" stroke="#b46d88" strokeWidth="4"><path d="M-8 -9h9l8 39h44l8-29H4" fill="#f4b1c7"/><circle cx="14" cy="39" r="5" fill="#856873"/><circle cx="49" cy="39" r="5" fill="#856873"/><g transform="translate(30 12) scale(.55)"><Bow/></g></g>}</g></svg></div>
 <div className="ss-pad">{[['w','↑'],['a','←'],['s','↓'],['d','→']].map(([key,label])=><button key={key} aria-label={'Move '+label} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);keys.current.add(key)}} onLostPointerCapture={()=>keys.current.delete(key)}>{label}</button>)}</div></>
}
