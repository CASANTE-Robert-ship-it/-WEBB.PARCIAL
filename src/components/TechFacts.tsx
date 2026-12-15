"use client";

import { useEffect, useState } from "react";
import "./TechFacts.css";

const facts = [
  { category: "INTELIGENCIA ARTIFICIAL", title: "La IA también aprende jugando.", text: "Algunos sistemas de inteligencia artificial mejoran sus estrategias jugando millones de partidas simuladas y aprendiendo de sus propios errores.", icon: "✧" },
  { category: "GAMING", title: "Los videojuegos reúnen muchas disciplinas.", text: "Un videojuego moderno combina música, narrativa, arte, programación y diseño de mundos en una experiencia interactiva.", icon: "⌁" },
  { category: "HARDWARE", title: "Tu SSD no tiene partes móviles.", text: "A diferencia de un disco duro tradicional, una unidad SSD utiliza memoria flash para almacenar información y acceder a ella electrónicamente.", icon: "▦" },
  { category: "INTERNET", title: "Internet no es lo mismo que la Web.", text: "Internet es la infraestructura global que conecta dispositivos. La World Wide Web es uno de los servicios que funciona sobre esa red.", icon: "◎" },
  { category: "PROGRAMACIÓN", title: "Un navegador interpreta mucho más que HTML.", text: "Para mostrar una página, el navegador combina estructura, estilos y comportamiento, y calcula cómo presentar cada elemento en pantalla.", icon: "</>" },
  { category: "HISTORIA TECNOLÓGICA", title: "El primer sitio web sigue en línea.", text: "El primer sitio web fue creado en el CERN y explicaba el funcionamiento de la World Wide Web. Su dirección original continúa disponible.", icon: "⌘" },
  { category: "GAMING", title: "El sonido también guía al jugador.", text: "Los efectos de audio pueden comunicar peligro, distancia, movimiento o interacción incluso cuando esos elementos están fuera de la pantalla.", icon: "♫" },
  { category: "INTELIGENCIA ARTIFICIAL", title: "Los modelos de IA reconocen patrones.", text: "Los modelos de aprendizaje automático encuentran relaciones en los datos y utilizan esos patrones para generar predicciones o respuestas.", icon: "✳" },
  { category: "HARDWARE", title: "La refrigeración influye en el rendimiento.", text: "Cuando un procesador alcanza temperaturas elevadas, puede reducir automáticamente su velocidad para protegerse. Este mecanismo se conoce como thermal throttling.", icon: "❄" },
  { category: "INTERNET", title: "Los datos viajan en paquetes.", text: "La información enviada por una red se divide en paquetes que pueden recorrer diferentes rutas antes de llegar a su destino.", icon: "⇄" },
  { category: "PROGRAMACIÓN", title: "Los componentes permiten reutilizar código.", text: "En React, una interfaz puede dividirse en componentes independientes que se reutilizan y combinan para construir páginas más complejas.", icon: "◈" },
  { category: "HISTORIA TECNOLÓGICA", title: "La palabra bug tiene una curiosa historia.", text: "El término ya se utilizaba para describir fallos técnicos antes de la famosa polilla encontrada en un equipo informático en 1947.", icon: "⌬" },
];

export default function TechFacts() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % facts.length), 3000);
    return () => window.clearInterval(timer);
  }, [paused]);
  const fact = facts[active];
  const previous = () => setActive((value) => (value - 1 + facts.length) % facts.length);
  const next = () => setActive((value) => (value + 1) % facts.length);

  return (
    <section className="tech-facts-section" aria-label="Curiosidades tecnológicas">
      <div className="tech-facts-heading">
        <div><span className="tech-facts-eyebrow">05 / CURIOSIDADES TECNOLÓGICAS</span><h2>DATOS <span>TECH.</span></h2></div>
        <p>Pequeños datos. Grandes ideas. Un vistazo al universo tecnológico.</p>
      </div>
      <article className="tech-facts-card" aria-live="polite">
        <div className="tech-facts-card-top"><div className="tech-facts-label"><span className="tech-facts-live-dot" />DESCUBRIMIENTO TECNOLÓGICO</div><span className="tech-facts-counter">{String(active + 1).padStart(2, "0")} <i>/</i> {String(facts.length).padStart(2, "0")}</span></div>
        <div className="tech-facts-content" key={active}><div className="tech-facts-icon" aria-hidden="true">{fact.icon}</div><div className="tech-facts-copy"><span className="tech-facts-category">{fact.category}</span><h3>{fact.title}</h3><p>{fact.text}</p></div></div>
        <div className="tech-facts-progress"><span key={`${active}-${paused}`} className={paused ? "paused" : ""} /></div>
        <div className="tech-facts-controls"><span className="tech-facts-hint">{paused ? "EN PAUSA" : "CAMBIO AUTOMÁTICO · 3 SEG"}</span><div className="tech-facts-buttons"><button type="button" onClick={previous} aria-label="Dato anterior">←</button><button type="button" className="tech-facts-play" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Reanudar" : "Pausar"}>{paused ? "▶" : "Ⅱ"}</button><button type="button" onClick={next} aria-label="Dato siguiente">→</button></div></div>
      </article>
    </section>
  );
}
