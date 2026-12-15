"use client";
import { useState } from "react";
import { products,useStore } from "./StoreContext";
import "./StoreUI.css";
export function StoreHeaderActions(){const {cartCount,setCartOpen}=useStore();return <button className="store-cart-trigger" onClick={()=>setCartOpen(true)} type="button" aria-label="Abrir carrito"><span>🛒</span><small>MI CARRITO</small><b>{cartCount}</b></button>;}
export function StoreCartDrawer(){
 const {cart,cartOpen,setCartOpen,changeQuantity,removeFromCart,cartTotal}=useStore();
 const [message,setMessage]=useState("");
 if(!cartOpen)return null;
 function confirm(){if(cart.length)setMessage("Pedido de demostración registrado. No se realizó ningún cobro.");}
 return <div className="store-drawer-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setCartOpen(false);}}><aside className="store-drawer">
 <div className="store-drawer-head"><div><span className="store-eyebrow">TU SELECCIÓN</span><h2>Mi carrito ({cart.reduce((n,l)=>n+l.quantity,0)})</h2></div><button onClick={()=>setCartOpen(false)} type="button">×</button></div>
 <div className="store-drawer-items">{cart.length===0&&<div className="store-empty-cart"><span>🛒</span><h3>Tu carrito está vacío</h3><p>Explora el catálogo y agrega tus productos favoritos.</p></div>}
 {cart.map(line=>{const p=products.find(item=>item.id===line.productId);if(!p)return null;return <div className="store-cart-line" key={p.id}><img src={p.image} alt={p.name}/><div className="store-cart-line-info"><strong>{p.name}</strong><small>{p.price.toLocaleString("es-BO")} Bs</small><div className="store-quantity"><button onClick={()=>changeQuantity(p.id,-1)} type="button">−</button><span>{line.quantity}</span><button onClick={()=>changeQuantity(p.id,1)} type="button">+</button><button className="store-remove" onClick={()=>removeFromCart(p.id)} type="button">Quitar</button></div></div><b>{(p.price*line.quantity).toLocaleString("es-BO")} Bs</b></div>;})}</div>
 <div className="store-drawer-foot"><div className="store-total"><span>Total estimado</span><strong>{cartTotal.toLocaleString("es-BO")} Bs</strong></div><button className="store-checkout-button" disabled={!cart.length} onClick={confirm} type="button">CONFIRMAR PEDIDO DE DEMOSTRACIÓN</button>{message&&<p className="store-order-message">{message}</p>}<small>Precios ilustrativos en bolivianos. Tienda de demostración académica.</small></div>
 </aside></div>;
}
