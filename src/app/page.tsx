"use client";

import { useMemo, useState } from "react";
import GarageChallenge from "@/components/GarageChallenge";

type Car = {
  id: number; brand: string; model: string; year: number; category: string;
  rarity: string; power: string; speed: string; image: string; story: string;
};

const cars: Car[] = [
  { id: 1, brand: "Porsche", model: "911 Carrera RS", year: 1973, category: "Clásicos", rarity: "Legendario", power: "210 HP", speed: "240 km/h", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85", story: "Una leyenda ligera creada para dominar carreteras y circuitos. Su silueta es una de las más reconocibles de la historia." },
  { id: 2, brand: "Nissan", model: "GT-R R34", year: 1999, category: "JDM", rarity: "Épico", power: "280 HP", speed: "250 km/h", image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1200&q=85", story: "Icono de la cultura japonesa. Tecnología, equilibrio y una enorme comunidad de entusiastas." },
  { id: 3, brand: "Lamborghini", model: "Aventador SVJ", year: 2019, category: "Superdeportivos", rarity: "Legendario", power: "770 HP", speed: "350 km/h", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=85", story: "Diseño radical y carácter atmosférico. Una pieza de colección nacida para llamar la atención." },
  { id: 4, brand: "Ford", model: "Mustang Fastback", year: 1967, category: "Muscle", rarity: "Raro", power: "320 HP", speed: "210 km/h", image: "https://images.unsplash.com/photo-1584345604476-8ec5d2e4e4a1?auto=format&fit=crop&w=1200&q=85", story: "El espíritu del muscle car americano: líneas musculosas, motor potente y presencia inconfundible." },
  { id: 5, brand: "Toyota", model: "Supra MK4", year: 1998, category: "JDM", rarity: "Épico", power: "320 HP", speed: "250 km/h", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85", story: "Un clásico moderno con enorme potencial de preparación y un lugar especial en la cultura tuner." },
  { id: 6, brand: "Ferrari", model: "F40", year: 1989, category: "Superdeportivos", rarity: "Legendario", power: "478 HP", speed: "324 km/h", image: "https://images.unsplash.com/photo-1592198084033-aade902d1b6d?auto=format&fit=crop&w=1200&q=85", story: "Una máquina pura, analógica y visceral. El homenaje definitivo a una era dorada del automovilismo." },
  { id: 7, brand: "BMW", model: "M3 E30", year: 1988, category: "Clásicos", rarity: "Raro", power: "200 HP", speed: "235 km/h", image: "https://images.unsplash.com/photo-1555215695-3004980adade?auto=format&fit=crop&w=1200&q=85", story: "ADN de competición en formato compacto. Un referente de ingeniería y conducción precisa." },
  { id: 8, brand: "Dodge", model: "Challenger Hellcat", year: 2021, category: "Muscle", rarity: "Épico", power: "717 HP", speed: "320 km/h", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=85", story: "Potencia descomunal y presencia intimidante. El músculo americano llevado al extremo." },
];

const categories = ["Todos", "Clásicos", "JDM", "Superdeportivos", "Muscle"];

export default function Home() {
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Car | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [garage, setGarage] = useState<number[]>([]);
  const [garageOpen, setGarageOpen] = useState(false);

  const visibleCars = useMemo(() => cars.filter((car) => {
    const categoryMatch = category === "Todos" || car.category === category;
    const searchMatch = `${car.brand} ${car.model} ${car.year} ${car.category}`.toLowerCase().includes(query.toLowerCase().trim());
    return categoryMatch && searchMatch;
  }), [category, query]);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const toggleFavorite = (id: number) => setFavorites((old) => old.includes(id) ? old.filter((x) => x !== id) : [...old, id]);
  const addToGarage = (id: number) => { setGarage((old) => old.includes(id) ? old : [...old, id]); setSelected(null); };

  return (
    <main>
      <header className="header">
        <a className="logo" href="#inicio"><span className="logo-symbol">LG</span><span>LEGENDS <i>GARAGE</i><small>COLECCIÓN · CULTURA · MOTOR</small></span></a>
        <nav><a href="#universo">Universo</a><a href="#coleccion">Colección</a><a href="#garage-challenge">Desafío</a><a href="#garaje">Garaje</a><a href="#eventos">Eventos</a></nav>
        <button className="garage-trigger" onClick={() => setGarageOpen(true)}>◈ MI GARAJE <b>{garage.length}</b></button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-bg" /><div className="hero-overlay" />
        <div className="hero-inner">
          <p className="kicker">— EL JUEGO DE LOS AUTOS LEGENDARIOS</p>
          <h1>NO SOLO LOS<br /><em>CONDUCES.</em><br />LOS CONVIERTES<br />EN <em>LEYENDA.</em></h1>
          <p className="hero-description">Descubre máquinas extraordinarias, restaura iconos del motor y construye una colección que cuente tu historia.</p>
          <div className="actions"><button className="primary" onClick={() => scrollTo("coleccion")}>EXPLORAR COLECCIÓN ↗</button><button className="secondary" onClick={() => scrollTo("universo")}>DESCUBRIR EL JUEGO</button></div>
          <div className="stats"><div><b>08</b><span>VEHÍCULOS DESTACADOS</span></div><div><b>04</b><span>CLASES DE RAREZA</span></div><div><b>∞</b><span>HISTORIAS POR CREAR</span></div></div>
        </div>
        <div className="hero-foot"><span>01 / 08</span><span>ICONOS QUE MARCARON UNA ERA</span><span>LEGENDS GARAGE ®</span></div>
      </section>

      <section className="intro wrap" id="universo">
        <div><p className="kicker">01 / EL UNIVERSO</p><h2>EL MOTOR TIENE<br /><em>MEMORIA.</em></h2></div>
        <div className="intro-copy"><p>Hay autos que son mucho más que metal, potencia y velocidad. Son piezas de historia, símbolos de una generación y sueños que sobreviven al paso del tiempo.</p><p>En Legends Garage cada vehículo tiene una identidad. Encuentra ejemplares únicos, conoce su legado y escribe el siguiente capítulo de tu colección.</p><button className="link-button" onClick={() => scrollTo("coleccion")}>CONOCE LAS LEYENDAS ↗</button></div>
      </section>

      <section className="collection wrap" id="coleccion">
        <div className="section-top"><div><p className="kicker">02 / GARAJE DE LEYENDAS</p><h2>ELIGE TU <em>PRÓXIMA LEYENDA.</em></h2></div><p>Cada auto tiene una historia.<br />¿Cuál vas a escribir tú?</p></div>
        <div className="tools"><div className="filters">{categories.map((item) => <button key={item} className={category === item ? "filter selected" : "filter"} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="search">⌕ <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar marca, modelo o año..." /></label></div>
        <div className="results"><span>{visibleCars.length} VEHÍCULOS ENCONTRADOS</span><span>SELECCIÓN CURADA / 2026</span></div>
        <div className="car-grid">
          {visibleCars.map((car, index) => <article className="car-card" key={car.id} style={{ animationDelay: `${index * 60}ms` }}>
            <button className="heart" onClick={() => toggleFavorite(car.id)} aria-label="Guardar favorito">{favorites.includes(car.id) ? "♥" : "♡"}</button>
            <button className="car-photo" onClick={() => setSelected(car)}><img src={car.image} alt={`${car.brand} ${car.model}`} loading="lazy" /><span>VER DETALLES ↗</span></button>
            <div className="car-details"><div className="meta"><span>{car.brand.toUpperCase()} / {car.year}</span><b className={`rarity ${car.rarity.toLowerCase()}`}>{car.rarity}</b></div><h3>{car.model}</h3><div className="specs"><span>{car.power}</span><span>{car.speed}</span><span>{car.category}</span></div><button className="link-button" onClick={() => setSelected(car)}>EXPLORAR VEHÍCULO ↗</button></div>
          </article>)}
        </div>
        {!visibleCars.length && <p className="no-results">No encontramos vehículos. Prueba otra búsqueda.</p>}
      </section>

      <GarageChallenge />

      <section className="rarities"><div className="wrap rarity-layout"><div><p className="kicker">03 / EL VALOR DE UNA LEYENDA</p><h2>NO TODAS LAS<br /><em>HISTORIAS</em> SON IGUALES.</h2><p className="muted">Descubre vehículos de distintas categorías. Cuanto más extraordinaria es la historia, más difícil es encontrar esa pieza para tu garaje.</p></div><div className="rarity-list"><div><i className="dot common-dot" /><b>01</b><strong>COMÚN</strong><small>El comienzo de toda colección.</small></div><div><i className="dot rare-dot" /><b>02</b><strong>RARO</strong><small>Modelos difíciles de encontrar.</small></div><div><i className="dot epic-dot" /><b>03</b><strong>ÉPICO</strong><small>Ingeniería que dejó huella.</small></div><div><i className="dot legendary-dot" /><b>04</b><strong>LEGENDARIO</strong><small>Piezas que definen una era.</small></div></div></div></section>

      <section className="garage-section wrap" id="garaje"><div className="garage-image"><img src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1500&q=85" alt="Taller de restauración" loading="lazy" /></div><div><p className="kicker">04 / TU ESPACIO PERSONAL</p><h2>UNA LEYENDA<br />NUNCA <em>TERMINA.</em></h2><p className="muted">Tu garaje es mucho más que un lugar para guardar autos. Es tu taller, tu galería y el reflejo de tu pasión por el mundo del motor.</p><ul><li>Construye una colección con identidad.</li><li>Restaura clásicos y descubre sus detalles.</li><li>Personaliza cada máquina a tu estilo.</li></ul><button className="primary" onClick={() => setGarageOpen(true)}>ENTRAR A MI GARAJE ↗</button></div></section>

      <section className="events" id="eventos"><div className="event-bg" /><div className="event-content"><p className="kicker">05 / PRÓXIMAMENTE</p><h2>EL ASFALTO<br />TE ESTÁ <em>LLAMANDO.</em></h2><p>Exhibiciones, desafíos de conducción y encuentros para coleccionistas. Tu próxima historia comienza en la línea de salida.</p><button className="primary" onClick={() => setGarageOpen(true)}>PREPARAR MI COLECCIÓN ↗</button></div></section>

      <footer className="footer"><a className="logo" href="#inicio"><span className="logo-symbol">LG</span><span>LEGENDS <i>GARAGE</i><small>COLECCIÓN · CULTURA · MOTOR</small></span></a><span>UN HOMENAJE A LAS MÁQUINAS QUE HICIERON HISTORIA.</span><span>© 2026 LEGENDS GARAGE · PROYECTO CONCEPTUAL</span></footer>

      {selected && <div className="backdrop" onClick={() => setSelected(null)}><article className="modal" onClick={(e) => e.stopPropagation()}><button className="close" onClick={() => setSelected(null)}>✕</button><img src={selected.image} alt={`${selected.brand} ${selected.model}`} /><div className="modal-body"><p className="kicker">{selected.brand} / {selected.year} / {selected.rarity}</p><h2>{selected.model}</h2><p>{selected.story}</p><div className="modal-specs"><span><b>{selected.power}</b><small>POTENCIA</small></span><span><b>{selected.speed}</b><small>VELOCIDAD</small></span></div><button className="primary wide" onClick={() => addToGarage(selected.id)}>{garage.includes(selected.id) ? "YA ESTÁ EN TU GARAJE" : "AÑADIR A MI GARAJE ↗"}</button></div></article></div>}

      {garageOpen && <div className="drawer-backdrop" onClick={() => setGarageOpen(false)}><aside className="drawer" onClick={(e) => e.stopPropagation()}><button className="close" onClick={() => setGarageOpen(false)}>✕</button><p className="kicker">TU COLECCIÓN PERSONAL</p><h2>MI <em>GARAJE</em></h2><p className="muted">{garage.length} vehículos guardados</p>{garage.length ? garage.map((id) => { const car = cars.find((item) => item.id === id)!; return <div className="garage-item" key={id}><img src={car.image} alt={car.model} /><div><b>{car.model}</b><small>{car.brand} · {car.year}</small></div><button onClick={() => setGarage((old) => old.filter((x) => x !== id))}>QUITAR</button></div>; }) : <div className="empty"><span>◈</span><h3>Tu historia comienza aquí.</h3><p>Explora la colección y añade tus primeros vehículos al garaje.</p><button className="primary" onClick={() => { setGarageOpen(false); scrollTo("coleccion"); }}>EXPLORAR AUTOS ↗</button></div>}</aside></div>}
    </main>
  );
}
