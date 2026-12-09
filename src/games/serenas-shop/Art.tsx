import {find,type Kind} from './catalog'
export function Bow({color='#dc7493'}:{color?:string}){
 return <g fill={color} stroke="#a45f75" strokeWidth="1.4"><path d="M0 0 Q-18 -17 -17 -2 Q-20 12 -2 4 L-8 17 -1 14 3 4 10 16 14 13 6 3 Q24 12 21 -2 Q20 -15 4 -1Z"/><ellipse cx="2" cy="2" rx="4" ry="5"/></g>
}
function Ear({x,skin,mirror=false}:{x:number;skin:string;mirror?:boolean}){
 return <g transform={`translate(${x} 63) scale(${mirror?-1:1} 1)`}>
   <circle r="8" fill={skin}/>
   <path d="M-4 1q0-5 5-4" fill="none" stroke="currentColor" color="#aa706e" strokeWidth="1.6" strokeLinecap="round"/>
 </g>
}
function HairPuff({x,y,color}:{x:number;y:number;color:string}){
 return <g transform={`translate(${x} ${y})`}>
   <path d="M-12 5Q-20 0-14-9Q-11-16-5-14Q2-21 10-14Q20-11 16-2Q20 7 10 12Q1 18-6 12Q-13 14-12 5Z" fill={color}/>
   <path d="M-10-6q2-5 6-5m4-1q4-3 7 0" fill="none" stroke="#fff4e5" opacity=".35" strokeWidth="2.6"/>
 </g>
}
function Cheek({x,y,color}:{x:number;y:number;color:string}){
 return <g transform={`translate(${x} ${y})`} stroke="none">
   <ellipse rx="7" ry="4.2" fill={color}/>
   <path d="m-3 0 1-1m3 1 1-1" stroke="#ae716f" strokeWidth="1.5" strokeLinecap="round"/>
 </g>
}
export type Motion = 'idle' | 'down' | 'up' | 'left' | 'right'
export function Doll({look,skin='#f5c9b3',hair='#775047',clerk=false,mannequin=false,motion='idle'}:{look:string[];skin?:string;hair?:string;clerk?:boolean;mannequin?:boolean;motion?:Motion}){
 const color=(kind:Kind)=>look.map(find).find(i=>i.kind===kind)?.color
 const dress=clerk?'#607795':color('dress')||'#ef94ae', locks=color('hair')||hair
 const side=motion==='left'||motion==='right'
 const back=motion==='up'
 if(side)return <g className="ss-walking ss-profile" data-motion={motion} stroke="#654650" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
   <ellipse cx="60" cy="153" rx="28" ry="4" fill="#9f7881" opacity=".15" stroke="none"/>
   <g transform={motion==='left'?'translate(120 0) scale(-1 1)':undefined}>
     <g transform="translate(14 0) scale(.77 1)">
     {/* Both legs pivot under the skirt, with the far shoe slightly behind. */}
     {[false,true].map(near=><g key={String(near)} transform={near?'translate(65 120)':'translate(54 118)'}>
       <g className={near?'ss-foot-first':'ss-foot-second'}>
         <rect x="-7" width="15" height="29" rx="7" fill={skin}/>
         <path d="M-7 19q7 2 15 0v10H-7z" fill="#fff9ed"/>
         <path d="M-7 25q8 2 14 0 12-1 14 5 1 4-6 5H-5q-5-1-2-10Z" fill={dress}/>
       </g>
     </g>)}
     <path d="M48 78q12-5 23 1 6 3 7 17l1 10 8 15q-1 8-25 8-24 0-29-6l9-18 1-15q0-8 5-12Z" fill={dress}/>
     <path d="M36 123q24 7 47 0M42 104q18 4 36 0" fill="none" stroke="#fff7ed" strokeWidth="4"/>
     {color('bag')&&<g><path d="M64 85l-17 32" fill="none"/><rect x="37" y="112" width="21" height="16" rx="5" fill={color('bag')}/></g>}
     <g transform="translate(56 84)"><g className="ss-profile-arm">
       <path d="M-7 2q6-6 13 0l6 27q4 7-2 11-7 4-12-3-4-8-6-35Z" fill={skin}/>
       <ellipse cy="2" rx="10" ry="8" fill={dress}/>
     </g></g>
     </g>
     <g transform="translate(-4 -5) scale(1.07 .97)">
     <path d="M31 53q-1-34 29-36 29-2 32 29l-1 12q0 5 6 8 1 4-6 5-3 17-22 17-34 0-38-35Z" fill={skin}/>
     <ellipse cx="83" cy="58" rx="4.1" ry="5.7" fill="#694b52"/><circle cx="84" cy="56" r="1.5" fill="white" stroke="none"/>
     <Cheek x={74} y={67} color={color('blush')||'#f3aeab'}/>
     <path d="M85 75q3 2 5 0" fill="none"/>
     {color('glow')&&<path d="m72 63 2-3 1 3 3 1-3 1-1 3-2-3-2-1Z" fill="white" stroke="none"/>}
     <path d="M92 48q-11-2-20-15 0 11-10 17l-3-9q2 14-6 25-6 8-2 18l4 8q-14 4-19-7l-2 7q-13-4-11-17 4-13 2-25-2-37 32-37 31-2 35 35Z" fill={locks}/>
     <Ear x={54} skin={skin}/>
     <HairPuff x={30} y={33} color={locks}/>
     <g transform="translate(39 36) rotate(-15) scale(.52)"><Bow color={color('bow')||dress}/></g></g>
   </g>
 </g>
 return <g className={motion==='idle'?undefined:'ss-walking'} data-motion={motion} stroke="#654650" strokeWidth="2.2" strokeLinejoin="round">
 <ellipse cx="60" cy="153" rx="32" ry="5" fill="#9f7881" opacity=".15" stroke="none"/>
 <g>
 {!mannequin&&<path d="M24 52Q19 13 60 14Q104 11 98 58L103 97Q98 109 77 96H38Q12 107 19 86Z" fill={locks}/>}
 <g transform="translate(15 0) scale(.75 1)">
 {[39,65].map(x=><g key={x} className={x===39?'ss-foot-first':'ss-foot-second'}>
   <rect x={x} y="119" width="15" height="31" rx="8" fill={skin}/>
   <path d={`M${x} 139q7 2 15 0v10h-15Z`} fill="#fff9ed"/>
   <rect x={x-4} y="145" width="25" height="10" rx="5" fill={dress}/>
 </g>)}
 <path d="M41 81q-8 1-13 15l-9 22q-4 8 2 12 8 5 13-4l9-25Zm38 0q8 1 13 15l9 22q4 8-2 12-8 5-13-4l-9-25Z" fill={skin}/>
 <path d="M44 78q-9 0-14 11l-8 17 13 6 6-13-1 7-10 17q3 7 30 7t30-7l-10-17-1-7 6 13 13-6-8-17q-5-11-14-11Z" fill={dress}/>
 <path d="M45 80q5 11 15 6 11 6 16-6M33 124q27 8 54 0" fill="none" stroke="#fff9ef" strokeWidth="4"/>
 <path d="M41 104q19 4 38 0" fill="none" stroke="#fff7ed" strokeWidth="4"/>
 <g transform="translate(60 105) scale(.4)"><Bow color={dress}/></g>
 </g>
 <g transform="translate(-6 -5) scale(1.1 .97)">
 {!mannequin&&<><Ear x={23} skin={skin}/><Ear x={97} skin={skin} mirror/></>}
 <path d="M24 54Q24 24 60 24Q96 24 96 54L96 64Q95 87 61 88Q25 88 24 65Z" fill={skin}/>
 {!mannequin&&<>{[27,93].map(x=><HairPuff key={x} x={x} y={27} color={locks}/>)}</>}
 {back&&<path d="M24 53Q19 12 60 13Q101 12 98 55L96 87Q90 100 81 94Q70 106 60 98Q44 106 37 95Q22 100 23 84Z" fill={locks}/>}
 {!mannequin&&!back&&<><path d="M23 57Q17 12 56 12Q99 7 98 55Q85 55 80 39Q79 52 68 49L65 39Q62 52 50 49L50 41Q40 54 32 52L29 63Z" fill={locks}/>
 {[44,75].map(x=><g key={x}><ellipse cx={x} cy="60" rx="4.4" ry="5.5" fill={clerk?'#70aede':'#4c3840'}/><circle cx={x+1} cy="58" r="1.6" fill="white" stroke="none"/><Cheek x={x+(x<60?-7:7)} y={69} color={color('blush')||'#f3aeab'}/></g>)}
 <ellipse cx="60" cy="66" rx="3" ry="2" fill="#d59b8e" stroke="none"/><path d="M53 73q7 3 14 0-1 8-7 8t-7-8Z" fill="#975963"/>{color('glow')&&<text x="75" y="73" stroke="none" fill="white">✦</text>}
 <g transform="translate(86 29) rotate(18) scale(.52)"><Bow color={color('bow')||dress}/></g></>}
 {back&&<g transform="translate(59 81) scale(.5)"><Bow color={color('bow')||dress}/></g>}
 </g>
 {color('bag')&&<g><path d="M50 81l24 33" fill="none"/><rect x="63" y="110" width="22" height="17" rx="5" fill={color('bag')}/></g>}</g></g>
}
export function Avatar(props:Parameters<typeof Doll>[0]){return <svg viewBox="0 0 120 160" aria-hidden="true"><Doll {...props}/></svg>}
