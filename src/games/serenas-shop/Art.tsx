import {find,type Kind} from './catalog'
export function Bow({color='#dc7493'}:{color?:string}){
 return <g fill={color} stroke="#a45f75" strokeWidth="1.4"><path d="M0 0 Q-18 -17 -17 -2 Q-20 12 -2 4 L-8 17 -1 14 3 4 10 16 14 13 6 3 Q24 12 21 -2 Q20 -15 4 -1Z"/><ellipse cx="2" cy="2" rx="4" ry="5"/></g>
}
export type Motion = 'idle' | 'down' | 'up' | 'left' | 'right'
export function Doll({look,skin='#f5c9b3',hair='#775047',clerk=false,mannequin=false,motion='idle'}:{look:string[];skin?:string;hair?:string;clerk?:boolean;mannequin?:boolean;motion?:Motion}){
 const color=(kind:Kind)=>look.map(find).find(i=>i.kind===kind)?.color
 const dress=clerk?'#607795':color('dress')||'#ef94ae', locks=color('hair')||hair
 const side=motion==='left'||motion==='right'
 const back=motion==='up'
 if(side)return <g className="ss-walking ss-profile" data-motion={motion} stroke="#805967" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
   <ellipse cx="60" cy="153" rx="28" ry="4" fill="#9f7881" opacity=".15" stroke="none"/>
   <g transform={motion==='left'?'translate(120 0) scale(-1 1)':undefined}>
     {/* Both legs pivot under the skirt, with the far shoe slightly behind. */}
     {[false,true].map(near=><g key={String(near)} transform={near?'translate(59 122)':'translate(55 120)'}>
       <g className={near?'ss-foot-first':'ss-foot-second'}>
         <rect x="-4" width="9" height="26" rx="4" fill={skin}/>
         <path d="M-4 15h9v11h-9z" fill="#fff9ed"/>
         <path d="M-4 24q4 2 8 0 9 0 10 5 0 3-6 3H-4q-3-1 0-8Z" fill={dress}/>
       </g>
     </g>)}
     <path d="M49 82q11-7 21 2l-1 19q5 13 14 24-21 10-48 0l13-25Z" fill={dress}/>
     <path d="M37 126q20 8 44 0M47 103q12 4 23 0" fill="none" stroke="#fff7ed" strokeWidth="4"/>
     {color('bag')&&<g><path d="M64 85l-17 32" fill="none"/><rect x="37" y="112" width="21" height="16" rx="5" fill={color('bag')}/></g>}
     <g transform="translate(59 88)"><g className="ss-profile-arm">
       <path d="M-5 4q0-7 9-4l2 18q0 6-5 6t-6-6Z" fill={skin}/>
       <ellipse cy="2" rx="8" ry="7" fill={dress}/>
     </g></g>
     <path d="M31 53q-1-34 29-36 29-2 32 29l-1 12q0 5 6 8 1 4-6 5-3 17-22 17-34 0-38-35Z" fill={skin}/>
     <ellipse cx="83" cy="58" rx="4.1" ry="5.7" fill="#694b52"/><circle cx="84" cy="56" r="1.5" fill="white" stroke="none"/>
     <ellipse cx="76" cy="67" rx="5" ry="2.8" fill={color('blush')||'#f3aeab'} stroke="none"/>
     <path d="M85 75q3 2 5 0" fill="none"/>
     {color('glow')&&<path d="m72 63 2-3 1 3 3 1-3 1-1 3-2-3-2-1Z" fill="white" stroke="none"/>}
     <path d="M92 48q-11-2-20-15 0 11-10 17l-3-9q2 14-6 25-6 8-2 18l4 8q-14 4-19-7l-2 7q-13-4-11-17 4-13 2-25-2-37 32-37 31-2 35 35Z" fill={locks}/>
     <g transform="translate(39 36) rotate(-15) scale(.52)"><Bow color={color('bow')||dress}/></g>
   </g>
 </g>
 return <g className={motion==='idle'?undefined:'ss-walking'} data-motion={motion} stroke="#805967" strokeWidth="1.8" strokeLinejoin="round">
 <ellipse cx="60" cy="153" rx="32" ry="5" fill="#9f7881" opacity=".15" stroke="none"/>
 <g>
 {!mannequin&&<path d="M24 52Q19 13 60 14Q104 11 98 58L103 97Q98 109 77 96H38Q12 107 19 86Z" fill={locks}/>}
 {[46,68].map(x=><g key={x} className={x===46?'ss-foot-first':'ss-foot-second'}><rect x={x} y="124" width="10" height="25" rx="5" fill={skin}/><path d={`M${x} 137h10v11h-10z`} fill="#fff9ed"/><ellipse cx={x+4} cy="149" rx="8" ry="4" fill={dress}/></g>)}
 <path d="M43 86 Q32 88 28 105 Q30 114 37 109L45 98M76 87Q88 84 94 105Q94 114 86 108L77 98" fill={skin}/>
 <path d="M42 82Q35 81 31 95L41 101 44 98 42 106Q36 114 29 129Q58 143 92 129L77 105 76 98 81 100 90 94Q85 81 76 82Z" fill={dress}/>
 <path d="M46 83Q50 99 60 89Q69 99 75 83M32 126Q60 138 89 126" fill="#fff9ef" stroke="#fff9ef" strokeWidth="4"/>
 <path d="M43 105Q60 110 77 105" fill="none" stroke="#fff7ed" strokeWidth="4"/>
 <g transform="translate(61 101) scale(.38)"><Bow color={dress}/></g>
 <ellipse cx="60" cy="56" rx="36" ry="31" fill={skin}/>
 {back&&<path d="M24 53Q19 12 60 13Q101 12 98 55L96 87Q90 100 81 94Q70 106 60 98Q44 106 37 95Q22 100 23 84Z" fill={locks}/>}
 {!mannequin&&!back&&<><path d="M24 53Q18 11 58 13Q99 9 98 54Q80 50 75 31Q68 46 55 46L58 33Q43 52 24 53Z" fill={locks}/>
 {[44,75].map(x=><g key={x}><ellipse cx={x} cy="60" rx="4.5" ry="6.2" fill={clerk?'#70aede':'#694b52'}/><circle cx={x+1} cy="58" r="1.6" fill="white" stroke="none"/><ellipse cx={x+(x<60?-6:6)} cy="69" rx="5" ry="2.8" fill={color('blush')||'#f3aeab'} stroke="none"/></g>)}
 <path d="M55 71q5 6 10 0" fill="none"/>{color('glow')&&<text x="75" y="73" stroke="none" fill="white">✦</text>}
 <g transform="translate(86 29) rotate(18) scale(.52)"><Bow color={color('bow')||dress}/></g></>}
 {back&&<g transform="translate(59 81) scale(.5)"><Bow color={color('bow')||dress}/></g>}
 {color('bag')&&<g><path d="M45 85l37 33" fill="none"/><rect x="71" y="111" width="22" height="17" rx="5" fill={color('bag')}/></g>}</g></g>
}
export function Avatar(props:Parameters<typeof Doll>[0]){return <svg viewBox="0 0 120 160" aria-hidden="true"><Doll {...props}/></svg>}
