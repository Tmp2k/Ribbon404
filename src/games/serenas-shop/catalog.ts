export type Kind = 'dress' | 'bow' | 'bag' | 'blush' | 'hair' | 'glow'
export type Item = { id: string; name: string; kind: Kind; color: string; price: number }
export const items: Item[] = [
  ['rose','Rose Ribbon','dress','#ef94ae',160],['blue','Bluebell Ballet','dress','#92bddb',160],['honey','Honey Blossom','dress','#e9c368',160],
  ['lilac','Lilac Tea Dress','dress','#bea2dc',185],['mint','Mint Macaron','dress','#a4d6bc',175],
  ['pearl','Pearl Bow','bow','#fff6dd',55],['berry','Berry Bow','bow','#db7398',65],
  ['purse','Petal Purse','bag','#eba3be',95],['satchel','Sky Satchel','bag','#90bbd6',90],
  ['peach','Peach Blush','blush','#ef9a82',45],['pink','Rosy Blush','blush','#da7892',50],
  ['cocoa','Cocoa Hair Tint','hair','#674135',85],['gold','Honey Hair Tint','hair','#d3a258',85],
  ['cream','Dewdrop Cream','glow','#fff6c9',40]
].map(([id,name,kind,color,price])=>({id:String(id),name:String(name),kind:kind as Kind,color:String(color),price:Number(price)}))
export const find = (id:string) => items.find(i=>i.id===id)!
export function wear(look:string[], id:string){
  const kind=find(id).kind
  if ((kind==='bag'||kind==='bow') && look.includes(id)) return look.filter(x=>x!==id)
  return [...look.filter(x=>find(x).kind!==kind),id]
}
export type Save={stars:number;owned:string[];look:string[];stored:string[];room:'shop'|'home'}
export const key='ribbon404:serenas-shop:v1'
