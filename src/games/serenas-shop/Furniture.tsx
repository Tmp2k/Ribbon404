import {Bow} from './Art'

export default function Furniture({name}:{name:string}){
 if(name==='Mirror'||name==='Dressing room')return <g stroke="#b69472" strokeWidth="3"><rect x="-24" y="-62" width="48" height="78" rx="23" fill="#fae2ab"/><rect x="-18" y="-56" width="36" height="64" rx="17" fill="#cde8ee"/><path d="m-11 -15 19-28m-12 34 16-23" stroke="#fffaf2"/><path d="M-18 12l-6 9m41-9 6 9"/><g transform="translate(0 -58) scale(.52)"><Bow/></g></g>
 if(name==='Pink trolley')return <g stroke="#a4607d" strokeWidth="3" strokeLinejoin="round"><path d="M-47-45h13l11 53h53" fill="none"/><path d="M-31-36h72L29-2h-53Z" fill="#f0b2c7"/><path d="M-15-32l4 24m12-24v24m17-24-4 24m-39-12h59" stroke="#fff0f4"/><circle cx="-15" cy="15" r="6" fill="#c58aa4"/><circle cx="27" cy="15" r="6" fill="#c58aa4"/><g transform="translate(5 -20) scale(.55)"><Bow/></g></g>
 if(name==='Accessories')return <g><path d="M-64 5H65v8H-64z" fill="#b98d80"/>{[-41,0,41].map((x,i)=><g key={x} transform={`translate(${x} -14)`}><path d="M-14 17Q-18 -3 0 -12Q17-3 14 17" fill="#ebd2b8"/><Bow color={['#dfa3b3','#a8c6dc','#f1d48c'][i]}/></g>)}</g>
 if(name==='Wardrobe')return <g fill="#eccabb" stroke="#b58b80" strokeWidth="2"><rect x="-40" y="-59" width="80" height="76" rx="6"/><path d="M0-55v68"/><circle cx="-6" cy="-13" r="2"/><circle cx="6" cy="-13" r="2"/></g>
 if(name==='Boutique')return <g><rect x="-28" y="-55" width="56" height="74" rx="8" fill="#cb9c90"/><rect x="-21" y="-49" width="42" height="50" rx="6" fill="#c3dce7"/><circle cx="17" cy="5" r="3" fill="#fff2bb"/></g>
 return <g stroke="#b88c94" strokeWidth="1.6"><rect x="-62" y="8" width="124" height="10" rx="3" fill="#d6b09e"/>{[-40,-13,15,40].map((x,i)=><g key={x} transform={`translate(${x} 8)`}><rect x="-7" y={-40+i*3} width="14" height="15" rx="3" fill="#e2bf84"/><rect x="-11" y={-29+i*3} width="22" height={29-i*3} rx="6" fill={['#efb9cf','#bddbe8','#ffe9aa','#e0c2e4'][i]}/><ellipse cy="-10" rx="6" ry="4" fill="#fff8ec"/></g>)}</g>
}
