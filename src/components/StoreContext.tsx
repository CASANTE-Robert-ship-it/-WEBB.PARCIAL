"use client";
import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";

export type Product = { id:number; name:string; category:string; price:number; oldPrice?:number; stock:number; rating:number; description:string; image:string; badge?:string };
export const products: Product[] = [
{ id:1,name:"Teclado mecánico RGB",category:"Periféricos",price:420,oldPrice:490,stock:12,rating:4.8,description:"Teclado mecánico con iluminación RGB para jugar y trabajar.",image:"https://xmnhhiumyzljdsnefmqx.supabase.co/storage/v1/object/public/pc-portables-images/1770222373523-hssyz6xvgvf.png",badge:"OFERTA"},
{ id:2,name:"Ratón gamer RGB",category:"Periféricos",price:185,stock:18,rating:4.6,description:"Ratón ergonómico con iluminación RGB y botones laterales.",image:"https://img.pikbest.com/png-images/20250909/ergonomic-gaming-mouse-with-rgb-lighting-isolated-on-transparent-background_11878476.jpg%21bw700"},
{ id:3,name:"Auriculares HyperX",category:"Audio",price:560,oldPrice:620,stock:7,rating:4.9,description:"Auriculares acolchados con micrófono para juegos y comunicación.",image:"https://retrogameskw.com/cdn/shop/files/hyperx-cloud-ii-pro-gaming-headset-black-red-headphones-headsets-hyperx-444489.webp?v=1745026133",badge:"DESTACADO"},
{ id:4,name:"Monitor gamer 24 pulgadas",category:"Monitores",price:1490,stock:5,rating:4.7,description:"Monitor Full HD con alta frecuencia de actualización.",image:"https://www.csi.com.bd/image/cache/catalog/pc-power/monitor/PP_PCG24F180C-1000x1000.jpg"},
{ id:5,name:"Tarjeta gráfica RTX",category:"Componentes",price:4850,stock:3,rating:4.9,description:"Tarjeta gráfica dedicada para juegos y creación de contenido.",image:"https://www.grosbill.com/images_produits/ca8417f4-a42c-4d9f-b6ee-c21d16881180.jpg"},
{ id:6,name:"Unidad SSD 1 TB",category:"Almacenamiento",price:590,stock:14,rating:4.8,description:"Almacenamiento rápido para sistema, aplicaciones y juegos.",image:"https://cdn.fstoppers.com/styles/large_16_9/s3/lead/2017/11/graphic-card-gpu-video-editing-photoshopt-lightroom-premiere-adobe-computer-diy-fan-cooler-cpu-radeon-geforce-nvidia-ssd-nvme-tutorial.jpg.webp?itok=YeFPAnkk"},
{ id:7,name:"Micrófono USB RGB",category:"Audio",price:680,stock:6,rating:4.7,description:"Micrófono USB para transmisiones, reuniones y grabaciones.",image:"https://tudogamer.cdn.magazord.com.br/img/2025/03/produto/611/microfone-gamer-maono-dm30-rgb-usb-condensador-preto-215271.jpg"},
{ id:8,name:"Silla gamer ergonómica",category:"Mobiliario",price:1750,stock:4,rating:4.5,description:"Silla de respaldo alto con apoyabrazos y soporte lumbar.",image:"https://krakenchairs.com/48-large_default/czarno-czerwony-fotel-gamingowy-kraken-alpha-series.jpg"},
{ id:9,name:"Combo de periféricos RGB",category:"Combos",price:790,oldPrice:890,stock:8,rating:4.6,description:"Conjunto de teclado, ratón y auriculares para tu espacio gamer.",image:"https://www.dlagaming.com/cdn/shop/articles/razer_blackwidow_2019_gallery04_9ca80d7a-d5fd-4716-b1f9-bae418ff4221.jpg?v=1747484921&width=1100",badge:"COMBO"},
{ id:10,name:"Control inalámbrico",category:"Accesorios",price:350,stock:10,rating:4.5,description:"Control para disfrutar juegos compatibles desde tu computadora.",image:"https://images.squarespace-cdn.com/content/v1/5e7eaf7501b2e061b53d2525/f7a4da21-2c61-4727-8ce9-387c9b668737/lara048656_17075_gaming_industry_branding_0c3d0bb9-3a7a-4146-82aa-2f4ba7dbb9ec.png?format=1000w"}
];
type Line={productId:number;quantity:number};
type Value={cart:Line[];addToCart:(id:number)=>void;changeQuantity:(id:number,delta:number)=>void;removeFromCart:(id:number)=>void;cartOpen:boolean;setCartOpen:(open:boolean)=>void;cartCount:number;cartTotal:number};
const Context=createContext<Value|null>(null);
export function StoreProvider({children}:{children:ReactNode}) {
 const [cart,setCart]=useState<Line[]>([]);
 const [cartOpen,setCartOpen]=useState(false);
 useEffect(()=>{try{const raw=localStorage.getItem("webb-cart");if(raw)setCart(JSON.parse(raw));}catch{localStorage.removeItem("webb-cart");}},[]);
 useEffect(()=>{localStorage.setItem("webb-cart",JSON.stringify(cart));},[cart]);
 const cartCount=cart.reduce((sum,line)=>sum+line.quantity,0);
 const cartTotal=cart.reduce((sum,line)=>sum+(products.find(p=>p.id===line.productId)?.price??0)*line.quantity,0);
 function addToCart(id:number){setCart(current=>{const p=products.find(item=>item.id===id);if(!p)return current;const line=current.find(item=>item.productId===id);if(line){if(line.quantity>=p.stock)return current;return current.map(item=>item.productId===id?{...item,quantity:item.quantity+1}:item);}return [...current,{productId:id,quantity:1}];});}
 function changeQuantity(id:number,delta:number){setCart(current=>current.map(line=>{if(line.productId!==id)return line;const stock=products.find(p=>p.id===id)?.stock??99;return {...line,quantity:Math.max(1,Math.min(stock,line.quantity+delta))};}));}
 function removeFromCart(id:number){setCart(current=>current.filter(line=>line.productId!==id));}
 const value=useMemo(()=>({cart,addToCart,changeQuantity,removeFromCart,cartOpen,setCartOpen,cartCount,cartTotal}),[cart,cartOpen,cartCount,cartTotal]);
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useStore(){const value=useContext(Context);if(!value)throw new Error("useStore requiere StoreProvider");return value;}
