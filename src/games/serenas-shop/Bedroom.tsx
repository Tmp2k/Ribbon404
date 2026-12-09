import type {ReactNode} from 'react'
import {Bow} from './Art'

export default function Bedroom({stopped,onUse}:{stopped:boolean;onUse:(name:string,x:number,y:number)=>void}){
  function object(name:string,x:number,y:number,art:ReactNode){
    const activate=()=>{if(!stopped)onUse(name,x,y)}
    return <g role="button" tabIndex={stopped?-1:0} aria-label={name} onClick={activate}
      onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate()}}}
      style={{cursor:'pointer'}}><title>{name}</title>{art}</g>
  }
  return <g strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <pattern id="bedroom-roses" width="54" height="43" patternUnits="userSpaceOnUse">
        <rect width="54" height="43" fill="#f9e4e2"/><path d="M25 22q-6 0-7-5 6 0 7 5m1-1q2-5 7-4-3 5-7 4" fill="#bdc9ad"/>
        <circle cx="26" cy="17" r="3.5" fill="#e8b5bd"/>
      </pattern>
      <pattern id="quilt" width="28" height="24" patternTransform="rotate(-5)" patternUnits="userSpaceOnUse">
        <rect width="28" height="24" fill="#eaa6bd"/><path d="m0 12 14-12 14 12-14 12Z" fill="none" stroke="#f6ccdb"/>
      </pattern>
    </defs>
    <rect width="900" height="550" fill="#efd2b8"/>
    <path d="M0 330h900M0 390h900M0 467h900M180 330l-25 60m444-60-8 60m-251 0-30 77m480-77 21 77m-660 0-40 83m480-83 8 83" fill="none" stroke="#dfbea8" strokeWidth="2"/>
    <rect width="900" height="265" fill="url(#bedroom-roses)"/>
    <rect y="252" width="900" height="16" fill="#fff1dd" stroke="#ccada0"/>
    <ellipse cx="502" cy="415" rx="189" ry="67" fill="#b6d3d6" stroke="#ffefde" strokeWidth="8"/>
    <ellipse cx="502" cy="415" rx="171" ry="54" fill="none" stroke="#e3efdf" strokeWidth="3" strokeDasharray="5 6"/>
    {/* Daylight above the headboard, framed by gathered curtains. */}
    <rect x="55" y="33" width="192" height="151" rx="6" fill="#bbdce7" stroke="#fff7e6" strokeWidth="10"/>
    <circle cx="192" cy="66" r="18" fill="#fff2bb"/><path d="M152 35v147M59 109h183" stroke="#fff8ea" strokeWidth="6"/>
    <path d="M44 25h82q-8 63-58 86l17 68-43 9Zm215 0h-82q8 63 58 86l-17 68 43 9Z" fill="#dda2b6" stroke="#be889c" strokeWidth="2"/>
    <path d="M39 23h225" stroke="#ac8974" strokeWidth="6"/>
    {/* The bed projects from its headboard into the room. */}
    <path d="M27 304V235q0-33 32-32 62-43 129 0 27-2 29 28v72Z" fill="#e8c1ad" stroke="#b8897d" strokeWidth="4"/>
    <path d="m25 276 175-7 92 130-249 23Z" fill="#fff8e6" stroke="#c29a90" strokeWidth="4"/>
    <rect x="44" y="243" width="139" height="49" rx="19" fill="#fffaf0" stroke="#dfb7bc" strokeWidth="3"/>
    <path d="m31 305 190-10 72 104-250 23Z" fill="url(#quilt)" stroke="#ba8396" strokeWidth="3"/>
    <path d="m40 408 253-23v23L42 432Z" fill="#dfb299" stroke="#bd9381" strokeWidth="3"/>
    {object('Wardrobe',339,351,<g stroke="#b08778" strokeWidth="3">
      <path d="M278 294V137q0-18 17-18 44-29 86 0 19 0 19 18v157Z" fill="#ebc4ad"/>
      {[288,344].map(x=><rect key={x} x={x} y="138" width="47" height="141" rx="17" fill="#f9dfcb"/>)}
      <path d="M290 294v11m95-11v11" strokeWidth="7"/><circle cx="329" cy="216" r="3" fill="#bc9460"/><circle cx="350" cy="216" r="3" fill="#bc9460"/>
      <g transform="translate(339 123) scale(.48)"><Bow/></g>
    </g>)}
    {object('Mirror',468,351,<g stroke="#ba9478" strokeWidth="5">
      <path d="m435 300-5 17m56-17 5 17"/><rect x="427" y="154" width="68" height="150" rx="33" fill="#f6dcaf"/>
      <rect x="434" y="162" width="54" height="132" rx="26" fill="#c5dfe5" stroke="#fdf1da" strokeWidth="3"/>
      <path d="m442 248 34-53m-21 67 26-41" stroke="#eef6ef" strokeWidth="4"/>
    </g>)}
    {object('Vanity',616,364,<g stroke="#b99388" strokeWidth="3">
      <ellipse cx="614" cy="180" rx="44" ry="54" fill="#f7dbbc"/><ellipse cx="614" cy="180" rx="37" ry="46" fill="#cde3e8"/>
      <path d="M549 250v63m130-63v63" strokeWidth="9"/><rect x="536" y="228" width="156" height="29" rx="7" fill="#f8dfcd"/>
      <path d="M610 243h10" stroke="#c79c64"/><ellipse cx="614" cy="294" rx="33" ry="12" fill="#eab8c8"/><path d="M594 305l-3 17m43-17 3 17"/>
      {[548,566,663].map((x,i)=><g key={x}><rect x={x+3} y={208-i*2} width="6" height="7" fill="#e2c389"/><rect x={x} y={214-i*2} width="13" height={13+i*2} rx="4" fill={i%2?'#c7d9e4':'#efbfce'}/></g>)}
    </g>)}
    {object('Boutique',804,351,<g stroke="#bf9c8c" strokeWidth="3">
      <rect x="749" y="84" width="113" height="184" rx="5" fill="#fff0da"/><rect x="758" y="92" width="95" height="173" fill="#dec1ad"/>
      <rect x="768" y="106" width="75" height="92" rx="20" fill="#f1d7c2"/><path d="m792 147 14-17 15 17" fill="none"/>
      <rect x="779" y="145" width="54" height="22" rx="4" fill="#fff5e8"/><text x="806" y="160" textAnchor="middle" fontSize="11" fill="#805c65" stroke="none">Boutique</text>
      <circle cx="835" cy="216" r="5" fill="#dbc184"/>
    </g>)}
  </g>
}
