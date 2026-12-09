import {useEffect,useRef,useState} from 'react'
import Furniture from './Furniture'
import {Doll,Bow} from './Art'
export const aisles:Record<string,string[]>={'Clothing':['dress'],'Accessories':['bow','bag'],'Beauty counter':['blush','hair','glow']}
const shop:[string,number,number][]=[['Clothing',140,120],['Accessories',435,120],['Beauty counter',735,120],['Dressing room',137,405],['Pink trolley',440,405],['Cashier',746,405]]
const home:[string,number,number][]=[['Wardrobe',140,140],['Mirror',435,140],['Vanity',735,140],['Boutique',735,410]]
export default function World({bedroom,look,cart,open,stopped}:{bedroom:boolean;look:string[];cart:boolean;open:(s:string)=>void;stopped:boolean}){
 const [pos,setPos]=useState({x:445,y:285}),keys=useRef(new Set<string>()),view=useRef<HTMLDivElement>(null)
 const [shoppers]=useState(()=>Array.from({length:2},()=>[['mint','lilac','honey','blue'][Math.floor(Math.random()*4)],Math.random()<.5?'purse':'pearl']))
 useEffect(()=>{if(stopped)return
 const positions=bedroom?home:shop
 let frame=0,last=0
 const down=(e:KeyboardEvent)=>{if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(e.key.toLowerCase())){e.preventDefault();keys.current.add(e.key.toLowerCase())}}
 const up=(e:KeyboardEvent)=>keys.current.delete(e.key.toLowerCase())
 const clear=()=>keys.current.clear()
 function tick(now:number){const dt=Math.min((now-last)/1000,.04);last=now
 const k=keys.current,x=Number(k.has('d')||k.has('arrowright'))-Number(k.has('a')||k.has('arrowleft')),y=Number(k.has('s')||k.has('arrowdown'))-Number(k.has('w')||k.has('arrowup'))
 if(x||y)setPos(p=>{const step=dt*185/Math.hypot(x,y),nx=Math.max(45,Math.min(855,p.x+x*step)),ny=Math.max(140,Math.min(515,p.y+y*step))
 return positions.some(([,sx,sy])=>Math.abs(sx-nx)<97&&ny>sy-70&&ny<sy+35)?p:{x:nx,y:ny}})
 frame=requestAnimationFrame(tick)}
 frame=requestAnimationFrame(tick);window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',clear)
 return()=>{clear();cancelAnimationFrame(frame);window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',clear)}
 },[stopped,bedroom])
 useEffect(()=>{const el=view.current;if(el){el.scrollLeft=pos.x*el.scrollWidth/900-el.clientWidth/2;el.scrollTop=pos.y*el.scrollHeight/550-el.clientHeight/2}},[pos,stopped])
 return <><div className="ss-view" ref={view}><svg className="ss-map" viewBox="0 0 900 550" aria-label={bedroom?'Your bedroom':'Boutique floor'}>
 <defs><pattern id="tiles" width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="64" height="64" fill="#fff3e6"/><rect width="32" height="32" fill="#f9e4d7"/><rect x="32" y="32" width="32" height="32" fill="#f9e4d7"/></pattern></defs>
 <rect width="900" height="550" fill="url(#tiles)"/><rect width="900" height="77" fill="#f4cbd2"/>{Array.from({length:15},(_,i)=><rect key={i} x={i*64} width="32" height="77" fill="#fff4e8"/>)}<path d="M0 75h900" stroke="#bd9698" strokeWidth="6"/>
 {bedroom&&<g transform="translate(55 330)"><rect width="230" height="110" rx="22" fill="#bf987e"/><rect x="6" y="-7" width="218" height="108" rx="18" fill="#f8ced7"/><rect x="16" y="3" width="54" height="80" rx="12" fill="white"/><text x="135" y="63" fill="#bb788e" fontSize="32">♡</text></g>}
 {(bedroom?home:shop).map(([name,x,y])=><g key={name} transform={`translate(${x} ${y})`} role="button" tabIndex={stopped?-1:0} aria-label={name} onClick={()=>{setPos({x,y:y+71});open(name)}} onKeyDown={e=>{if(e.key==='Enter'){setPos({x,y:y+71});open(name)}}} style={{cursor:'pointer'}}>
 <rect x="-91" y="-57" width="182" height="100" rx="18" fill="#d2ada2"/><rect x="-91" y="-65" width="182" height="98" rx="18" fill={name==='Dressing room'||name==='Mirror'?'#c3dce7':'#fff7e7'} stroke="#c89b9d" strokeWidth="2"/>
 {name==='Cashier'?<g transform="translate(-36 -84) scale(.62)"><Doll clerk look={[]}/></g>:name==='Clothing'?['rose','blue'].map((id,i)=><g key={id} transform={`translate(${-62+i*62} -70) scale(.52)`}><Doll look={[id]}/></g>):<Furniture name={name}/>}
 <rect x="-79" y="22" width="158" height="30" rx="14" fill="#fffaf2" stroke="#ce9dab"/><text textAnchor="middle" y="42" fill="#6b4955" fontSize="17">{name}</text></g>)}
 {!bedroom&&shoppers.map((outfit,i)=><g key={i} transform={`translate(${230+320*i} 196) scale(.57)`}><g className="ss-shopper" style={{animationDelay:i?"-3s":"0s",animationPlayState:stopped?"paused":"running"}}><Doll look={outfit} skin={i?'#bc8970':'#f5c9b3'}/></g></g>)}
 <g transform={`translate(${pos.x-36} ${pos.y-95}) scale(.62)`}><Doll look={look}/>{cart&&!bedroom&&<g transform="translate(102 107)" stroke="#b46d88" strokeWidth="4"><path d="M-8 -9h9l8 39h44l8-29H4" fill="#f4b1c7"/><circle cx="14" cy="39" r="5" fill="#856873"/><circle cx="49" cy="39" r="5" fill="#856873"/><g transform="translate(30 12) scale(.55)"><Bow/></g></g>}</g></svg></div>
 <div className="ss-pad">{[['w','↑'],['a','←'],['s','↓'],['d','→']].map(([key,label])=><button key={key} aria-label={'Move '+label} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);keys.current.add(key)}} onLostPointerCapture={()=>keys.current.delete(key)}>{label}</button>)}</div></>
}
