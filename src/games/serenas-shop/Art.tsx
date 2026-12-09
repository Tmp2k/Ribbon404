import {find,type Kind} from './catalog'
export function Bow({color='#dc7493'}:{color?:string}){
 return <g fill={color} stroke="#a45f75" strokeWidth="1.4"><path d="M0 0 Q-18 -17 -17 -2 Q-20 12 -2 4 L-8 17 -1 14 3 4 10 16 14 13 6 3 Q24 12 21 -2 Q20 -15 4 -1Z"/><ellipse cx="2" cy="2" rx="4" ry="5"/></g>
}
export function Doll({look,skin='#f5c9b3',hair='#775047',clerk=false}:{look:string[];skin?:string;hair?:string;clerk?:boolean}){
 const color=(kind:Kind)=>look.map(find).find(i=>i.kind===kind)?.color
 const dress=clerk?'#607795':color('dress')||'#ef94ae', locks=color('hair')||hair
 return <g stroke="#805967" strokeWidth="1.8" strokeLinejoin="round">
 <ellipse cx="60" cy="153" rx="32" ry="5" fill="#9f7881" opacity=".15" stroke="none"/>
 <path d="M24 52Q19 13 60 14Q104 11 98 58L103 97Q98 109 77 96H38Q12 107 19 86Z" fill={locks}/>
 {[46,68].map(x=><g key={x}><rect x={x} y="124" width="10" height="25" rx="5" fill={skin}/><path d={`M${x} 137h10v11h-10z`} fill="#fff9ed"/><ellipse cx={x+4} cy="149" rx="8" ry="4" fill={dress}/></g>)}
 <path d="M43 86 Q32 88 28 105 Q30 114 37 109L45 98M76 87Q88 84 94 105Q94 114 86 108L77 98" fill={skin}/>
 <path d="M42 82Q35 81 31 95L41 101 44 98 42 106Q36 114 29 129Q58 143 92 129L77 105 76 98 81 100 90 94Q85 81 76 82Z" fill={dress}/>
 <path d="M46 83Q50 99 60 89Q69 99 75 83M32 126Q60 138 89 126" fill="#fff9ef" stroke="#fff9ef" strokeWidth="4"/>
 <path d="M43 105Q60 110 77 105" fill="none" stroke="#fff7ed" strokeWidth="4"/>
 <g transform="translate(61 101) scale(.38)"><Bow color={dress}/></g>
 <ellipse cx="60" cy="56" rx="36" ry="31" fill={skin}/>
 <path d="M24 53Q18 11 58 13Q99 9 98 54Q80 50 75 31Q68 46 55 46L58 33Q43 52 24 53Z" fill={locks}/>
 {[44,75].map(x=><g key={x}><ellipse cx={x} cy="60" rx="4.5" ry="6.2" fill={clerk?'#70aede':'#694b52'}/><circle cx={x+1} cy="58" r="1.6" fill="white" stroke="none"/><ellipse cx={x+(x<60?-6:6)} cy="69" rx="5" ry="2.8" fill={color('blush')||'#f3aeab'} stroke="none"/></g>)}
 <path d="M55 71q5 6 10 0" fill="none"/>{color('glow')&&<text x="75" y="73" stroke="none" fill="white">✦</text>}
 <g transform="translate(86 29) rotate(18) scale(.52)"><Bow color={color('bow')||dress}/></g>
 {color('bag')&&<g><path d="M45 85l37 33" fill="none"/><rect x="71" y="111" width="22" height="17" rx="5" fill={color('bag')}/></g>}</g>
}
export function Avatar(props:Parameters<typeof Doll>[0]){return <svg viewBox="0 0 120 160" aria-hidden="true"><Doll {...props}/></svg>}
