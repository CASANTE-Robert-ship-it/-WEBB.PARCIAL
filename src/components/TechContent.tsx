"use client";

import { useEffect, useMemo, useState } from "react";
import "./TechContent.css";
import "./GamingZoneEnhancements.css";
import { products, useStore } from "./StoreContext";

type Article = {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  read: string;
  image: string;
  accent?: "purple" | "green";
  body: string[];
  tags: string[];
};

const articles: Article[] = [
  {
    id: 1,
    category: "VIDEOJUEGOS",
    title: "Cómo los videojuegos construyen mundos vivos",
    excerpt: "Diseño de niveles, iluminación y sonido: los detalles que hacen que un mundo virtual se sienta real.",
    read: "4 MIN",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=85",
    body: [
      "Un mundo de videojuego no se siente vivo solamente por tener buenos gráficos. La sensación nace de combinar arte, sonido, programación y diseño de niveles.",
      "La iluminación dirige la mirada y crea atmósferas. El sonido aporta profundidad y comunica peligro, distancia o movimiento. Los detalles ambientales hacen que el escenario parezca tener una historia propia.",
      "El diseño de niveles también guía al jugador sin necesidad de explicaciones constantes. Caminos, señales visuales, obstáculos y recompensas construyen una experiencia que invita a explorar.",
      "Cuando todos estos elementos trabajan juntos, el jugador deja de observar un escenario y comienza a formar parte de él."
    ],
    tags: ["Diseño", "Experiencia", "Mundos virtuales"]
  },
  {
    id: 2,
    category: "HARDWARE",
    title: "¿Qué componentes necesita una PC gamer?",
    excerpt: "El papel del procesador, la tarjeta gráfica, la memoria RAM y el almacenamiento.",
    read: "5 MIN",
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=85",
    body: [
      "Una PC para videojuegos combina componentes que trabajan en conjunto. El procesador ejecuta instrucciones, la tarjeta gráfica genera imágenes y la memoria RAM mantiene datos disponibles rápidamente.",
      "El SSD permite iniciar el sistema y cargar juegos con mayor rapidez que un disco duro mecánico tradicional. La fuente debe entregar energía suficiente y estable.",
      "También es importante elegir una placa madre compatible, una refrigeración adecuada y un gabinete con buen flujo de aire.",
      "La configuración correcta depende de los juegos, la resolución, el presupuesto y las futuras actualizaciones que se quieran realizar."
    ],
    tags: ["Procesador", "GPU", "Memoria RAM"]
  },
  {
    id: 3,
    category: "ESPORTS",
    title: "Los deportes electrónicos",
    excerpt: "Cómo los videojuegos competitivos combinan estrategia, práctica y coordinación.",
    read: "3 MIN",
    image: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=1200&q=85",
    accent: "purple",
    body: [
      "Los deportes electrónicos son competiciones organizadas de videojuegos. Pueden enfrentar jugadores individuales o equipos y cuentan con reglas, formatos, entrenamientos y torneos.",
      "La habilidad mecánica es importante, pero también cuentan la comunicación, la toma de decisiones, el conocimiento del juego y la preparación mental.",
      "Los equipos estudian estrategias, revisan partidas y practican situaciones para mejorar su coordinación.",
      "Su crecimiento ha creado comunidades, eventos y oportunidades profesionales alrededor de los videojuegos."
    ],
    tags: ["Competición", "Equipos", "Torneos"]
  },
  {
    id: 4,
    category: "TECNOLOGÍA",
    title: "FPS, resolución y tasa de refresco",
    excerpt: "Tres conceptos para comprender la fluidez y la calidad visual de un videojuego.",
    read: "4 MIN",
    image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1200&q=85",
    body: [
      "Los FPS indican cuántos cuadros por segundo genera el equipo. Una tasa mayor puede ofrecer movimiento más fluido, especialmente en juegos rápidos.",
      "La resolución describe la cantidad de píxeles que forman la imagen. Una resolución más alta puede mostrar más detalle, pero también exige más trabajo a la tarjeta gráfica.",
      "La tasa de refresco del monitor indica cuántas veces por segundo puede actualizar la imagen. Se expresa en hercios (Hz).",
      "Para aprovechar un monitor de alta frecuencia, el equipo debe ser capaz de generar suficientes cuadros por segundo."
    ],
    tags: ["Rendimiento", "Monitores", "FPS"]
  },
  {
    id: 5,
    category: "HARDWARE",
    title: "Ray tracing: luz más realista",
    excerpt: "La técnica que simula el comportamiento de la luz en escenas digitales.",
    read: "4 MIN",
    image: "https://images.unsplash.com/photo-1592155931584-901ac15763e3?auto=format&fit=crop&w=1200&q=85",
    accent: "purple",
    body: [
      "El trazado de rayos simula el recorrido de la luz para calcular reflejos, sombras e iluminación indirecta.",
      "Puede producir escenas visualmente más realistas, aunque requiere una cantidad importante de procesamiento.",
      "Algunas tarjetas gráficas incorporan unidades especializadas para acelerar estos cálculos.",
      "Su utilidad depende del juego, de la implementación y del equilibrio entre calidad visual y rendimiento."
    ],
    tags: ["Gráficos", "Iluminación", "GPU"]
  },
  {
    id: 6,
    category: "ESPORTS",
    title: "La estrategia también gana partidas",
    excerpt: "Por qué la comunicación y las decisiones en equipo son tan importantes.",
    read: "3 MIN",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=85",
    body: [
      "En los juegos competitivos, reaccionar rápido puede marcar la diferencia, pero tomar buenas decisiones antes de actuar suele ser igual de importante.",
      "La lectura del mapa permite anticipar movimientos y reconocer oportunidades. La comunicación ayuda a coordinar acciones.",
      "Un equipo consistente construye ventajas mediante planificación, adaptación y trabajo conjunto.",
      "Revisar las partidas después de jugar permite reconocer errores y convertirlos en objetivos concretos de entrenamiento."
    ],
    tags: ["Estrategia", "Trabajo en equipo", "Análisis"]
  },
  {
    id: 7,
    category: "HARDWARE",
    title: "SSD o disco duro: ¿cuál conviene?",
    excerpt: "Diferencias entre velocidad, capacidad, resistencia y uso cotidiano.",
    read: "4 MIN",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=1200&q=85",
    body: [
      "Un SSD utiliza memoria flash y no necesita platos giratorios ni cabezales mecánicos. Por eso suele ofrecer tiempos de acceso y carga mucho menores.",
      "Un disco duro mecánico puede ser útil cuando se necesita mucha capacidad a un costo menor, por ejemplo para guardar archivos grandes.",
      "Para el sistema operativo y los juegos que se utilizan con frecuencia, un SSD suele mejorar notablemente la experiencia.",
      "Antes de comprar, conviene comprobar el formato, la interfaz y la compatibilidad con la placa madre."
    ],
    tags: ["Almacenamiento", "SSD", "Hardware"]
  },
  {
    id: 8,
    category: "VIDEOJUEGOS",
    title: "Cómo elegir un mouse para jugar",
    excerpt: "Sensor, peso, forma y botones: características que influyen en la comodidad.",
    read: "3 MIN",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1200&q=85",
    accent: "purple",
    body: [
      "Un mouse para videojuegos debe sentirse cómodo durante sesiones prolongadas. La forma y el tamaño deben adaptarse a la mano y al tipo de agarre.",
      "El sensor registra el movimiento y su precisión es importante, pero un número de DPI muy alto no garantiza por sí solo un mejor rendimiento.",
      "El peso, los deslizadores, la calidad de los interruptores y la ubicación de los botones también influyen.",
      "La mejor elección es la que permite controlar el cursor con comodidad y consistencia."
    ],
    tags: ["Periféricos", "Mouse", "Ergonomía"]
  },
  {
    id: 9,
    category: "TECNOLOGÍA",
    title: "Conexión por cable o Wi-Fi para jugar",
    excerpt: "Latencia, estabilidad y factores que afectan las partidas en línea.",
    read: "4 MIN",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85",
    body: [
      "La latencia es el tiempo que tarda la información en viajar entre el dispositivo y el servidor. En juegos competitivos, una conexión estable es especialmente importante.",
      "Una conexión Ethernet suele ofrecer menor variación de latencia y menos interferencias que una conexión inalámbrica.",
      "El rendimiento del Wi-Fi depende de la distancia al router, los obstáculos, la congestión y la banda utilizada.",
      "Si se juega por Wi-Fi, ubicar bien el router y evitar interferencias puede ayudar a conseguir una conexión más estable."
    ],
    tags: ["Internet", "Redes", "Latencia"]
  },
  {
    id: 10,
    category: "VIDEOJUEGOS",
    title: "Mandos, teclado y control: elegir según el juego",
    excerpt: "Cada género puede favorecer un método de control diferente.",
    read: "3 MIN",
    image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=1200&q=85",
    body: [
      "No existe un único método de control ideal para todos los videojuegos. Los juegos de estrategia y muchos títulos de disparos suelen aprovechar teclado y mouse.",
      "Los mandos pueden resultar cómodos para plataformas, conducción, deportes y juegos diseñados alrededor de controles analógicos.",
      "La personalización de botones y la sensibilidad permite adaptar el control a las preferencias de cada jugador.",
      "Lo importante es elegir el dispositivo que ofrezca precisión, comodidad y una experiencia natural para cada género."
    ],
    tags: ["Mandos", "Teclado", "Periféricos"]
  },
  {
    id: 11,
    category: "HARDWARE",
    title: "Temperatura y refrigeración de tu PC",
    excerpt: "Por qué el flujo de aire y el mantenimiento ayudan a cuidar los componentes.",
    read: "4 MIN",
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=1200&q=85",
    accent: "purple",
    body: [
      "Los componentes generan calor mientras trabajan. Una refrigeración adecuada ayuda a mantener temperaturas dentro de los rangos previstos por sus fabricantes.",
      "El flujo de aire depende de la ubicación de los ventiladores, el diseño del gabinete y la organización de los cables.",
      "Limpiar filtros y retirar polvo acumulado ayuda a evitar obstrucciones. También conviene revisar que los ventiladores funcionen correctamente.",
      "Si las temperaturas son elevadas, se debe revisar la ventilación y el montaje antes de exigir más al equipo."
    ],
    tags: ["Refrigeración", "Mantenimiento", "PC"]
  },
  {
    id: 12,
    category: "ESPORTS",
    title: "Entrenar mejor: práctica con objetivos",
    excerpt: "Cómo convertir cada sesión de juego en una oportunidad para mejorar.",
    read: "3 MIN",
    image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?auto=format&fit=crop&w=1200&q=85",
    body: [
      "Jugar durante muchas horas no siempre significa mejorar. Una práctica útil tiene objetivos concretos y permite evaluar el progreso.",
      "Se puede trabajar por separado la precisión, el conocimiento del mapa, la comunicación o la toma de decisiones.",
      "Las pausas ayudan a mantener la concentración y evitar que el cansancio afecte el aprendizaje.",
      "Revisar una partida y elegir uno o dos aspectos para corregir puede ser más efectivo que intentar cambiar todo al mismo tiempo."
    ],
    tags: ["Entrenamiento", "Competitivo", "Mejora"]
  }
];

const articleCategories = ["TODOS", "VIDEOJUEGOS", "HARDWARE", "ESPORTS", "TECNOLOGÍA"];
const categories = ["TODOS", "Computadoras", "Componentes", "Periféricos", "Audio", "Monitores", "Almacenamiento", "Mobiliario", "Combos", "Accesorios"];

export default function TechContent() {
  const [articleCategory, setArticleCategory] = useState("TODOS");
  const [category, setCategory] = useState("TODOS");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [favoritesReady, setFavoritesReady] = useState(false);
  const [favoriteFilter, setFavoriteFilter] = useState(false);
  const [article, setArticle] = useState<Article | null>(null);
  const [detail, setDetail] = useState<number | null>(null);
  const [toast, setToast] = useState("");

  const { addToCart, setCartOpen } = useStore();

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("webb-parcial-gaming-favorites");
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setFavorites(parsed.filter((value): value is number => Number.isInteger(value)));
        }
      }
    } catch {
      setFavorites([]);
    } finally {
      setFavoritesReady(true);
    }
  }, []);

  useEffect(() => {
    if (favoritesReady) {
      window.localStorage.setItem("webb-parcial-gaming-favorites", JSON.stringify(favorites));
    }
  }, [favorites, favoritesReady]);

  useEffect(() => {
    if (!article) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setArticle(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [article]);

  const normalizedSearch = search.trim().toLocaleLowerCase("es");
  const shownArticles = useMemo(
    () => articles.filter((item) =>
      (articleCategory === "TODOS" || item.category === articleCategory) &&
      (`${item.title} ${item.excerpt} ${item.category} ${item.tags.join(" ")}`.toLocaleLowerCase("es").includes(normalizedSearch)) &&
      (!favoriteFilter || favorites.includes(item.id))
    ),
    [articleCategory, normalizedSearch, favorites, favoriteFilter]
  );

  const shownProducts = useMemo(
    () => products.filter((product) =>
      (category === "TODOS" || product.category === category) &&
      (`${product.name} ${product.description} ${product.category}`.toLocaleLowerCase("es").includes(normalizedSearch))
    ),
    [category, normalizedSearch]
  );

  const selected = products.find((product) => product.id === detail);
  const currentArticleIndex = article ? articles.findIndex((item) => item.id === article.id) : -1;

  function add(id: number) {
    addToCart(id);
    setToast("Producto agregado al carrito");
    window.setTimeout(() => setToast(""), 2200);
  }

  function toggleFavorite(id: number) {
    setFavorites((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id]
    );
  }

  function openAdjacentArticle(direction: -1 | 1) {
    if (currentArticleIndex < 0) return;
    const nextIndex = (currentArticleIndex + direction + articles.length) % articles.length;
    setArticle(articles[nextIndex]);
  }

  return (
    <div className="tech-content">
      <section className="tech-content-section" id="gaming-zone">
        <div className="tech-content-heading">
          <div>
            <span className="tech-content-eyebrow">06 / CULTURA GAMER</span>
            <h2>ZONA <span>GAMING.</span></h2>
          </div>
          <p>Artículos, análisis y conocimiento para explorar el universo de los videojuegos.</p>
        </div>

        <div className="gaming-zone-stats" aria-label="Contenido de Gaming Zone">
          <div><strong>{articles.length.toString().padStart(2, "0")}</strong><span>ARTÍCULOS</span></div>
          <div><strong>{articleCategories.length - 1}</strong><span>CATEGORÍAS</span></div>
          <div><strong>{favorites.length.toString().padStart(2, "0")}</strong><span>FAVORITOS</span></div>
        </div>

        <div className="tech-content-tools">
          <label className="tech-content-search">
            <span aria-hidden="true">⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar artículos y productos..."
              aria-label="Buscar artículos y productos"
            />
            {search && <button className="gaming-search-clear" onClick={() => setSearch("")} type="button" aria-label="Limpiar búsqueda">×</button>}
          </label>
          <button
            className={favoriteFilter ? "tech-content-favorite-filter active" : "tech-content-favorite-filter"}
            onClick={() => setFavoriteFilter((value) => !value)}
            type="button"
            aria-pressed={favoriteFilter}
          >
            ♥ {favoriteFilter ? "VER TODOS" : `FAVORITOS (${favorites.length})`}
          </button>
        </div>

        <div className="tech-content-filters" aria-label="Filtrar artículos por categoría">
          {articleCategories.map((item) => (
            <button
              key={item}
              className={articleCategory === item ? "active" : ""}
              onClick={() => setArticleCategory(item)}
              type="button"
              aria-pressed={articleCategory === item}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="gaming-results-line">
          <span>{shownArticles.length} {shownArticles.length === 1 ? "artículo encontrado" : "artículos encontrados"}</span>
          {(articleCategory !== "TODOS" || favoriteFilter || search) && (
            <button type="button" onClick={() => { setArticleCategory("TODOS"); setFavoriteFilter(false); setSearch(""); }}>
              LIMPIAR FILTROS
            </button>
          )}
        </div>

        <div className="tech-article-grid">
          {shownArticles.map((item) => (
            <article className={`tech-article-card ${item.accent === "purple" ? "accent-purple" : ""}`} key={item.id}>
              <div className="tech-article-art">
                <img src={item.image} alt="" loading="lazy" />
                <span className="tech-article-number">ARTÍCULO / {String(item.id).padStart(2, "0")}</span>
                <button
                  className={favorites.includes(item.id) ? "tech-article-save saved" : "tech-article-save"}
                  onClick={() => toggleFavorite(item.id)}
                  type="button"
                  aria-label={favorites.includes(item.id) ? `Quitar ${item.title} de favoritos` : `Guardar ${item.title} en favoritos`}
                  aria-pressed={favorites.includes(item.id)}
                >
                  {favorites.includes(item.id) ? "♥" : "♡"}
                </button>
              </div>
              <div className="tech-article-body">
                <div className="tech-article-meta"><span>{item.category}</span><small>{item.read}</small></div>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <button className="tech-content-read" onClick={() => setArticle(item)} type="button">
                  LEER ARTÍCULO <span aria-hidden="true">↗</span>
                </button>
              </div>
            </article>
          ))}
          {!shownArticles.length && (
            <div className="tech-content-empty">
              <strong>No encontramos artículos.</strong>
              <p>Prueba con otra palabra o cambia los filtros seleccionados.</p>
              <button type="button" onClick={() => { setArticleCategory("TODOS"); setFavoriteFilter(false); setSearch(""); }}>MOSTRAR TODOS</button>
            </div>
          )}
        </div>
      </section>

      <section className="tech-content-section tech-gear-section" id="tienda">
        <div className="tech-content-heading">
          <div>
            <span className="tech-content-eyebrow">07 / CATÁLOGO TECNOLÓGICO</span>
            <h2>TIENDA <span>ESCARABAJO.</span></h2>
          </div>
          <p>Explora productos, compara características y arma tu próximo equipo.</p>
        </div>

        <div className="store-intro-strip">
          <div><strong>TECNOLOGÍA PARA TU MUNDO</strong><span>Precios de demostración en bolivianos (Bs).</span></div>
          <button onClick={() => setCartOpen(true)} type="button">VER MI CARRITO ↗</button>
        </div>

        <div className="tech-content-filters store-category-filters">
          {categories.map((item) => (
            <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)} type="button">
              {item}
            </button>
          ))}
        </div>

        <div className="store-product-grid">
          {shownProducts.map((product) => (
            <article className="store-product-card" key={product.id}>
              <div className="store-product-image">
                <img src={product.image} alt={product.name} loading="lazy" />
                {product.badge && <span className="store-product-badge">{product.badge}</span>}
                <button className="store-product-detail" onClick={() => setDetail(product.id)} type="button" aria-label={`Ver detalles de ${product.name}`}>＋</button>
              </div>
              <div className="store-product-content">
                <span className="store-product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <div className="store-product-rating">★★★★★ <small>{product.rating.toFixed(1)}</small></div>
                <p>{product.description}</p>
                <div className="store-product-bottom"><strong>{product.price.toLocaleString("es-BO")} Bs</strong>{product.oldPrice && <del>{product.oldPrice.toLocaleString("es-BO")} Bs</del>}</div>
                <div className="store-product-stock">{product.stock} unidades disponibles</div>
                <button className="store-add-button" onClick={() => add(product.id)} type="button">AGREGAR AL CARRITO <span>＋</span></button>
              </div>
            </article>
          ))}
          {!shownProducts.length && <p className="tech-content-empty">No hay productos con esos filtros.</p>}
        </div>
      </section>

      {article && (
        <div className="tech-content-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setArticle(null); }}>
          <article className="tech-content-modal gaming-article-modal" role="dialog" aria-modal="true" aria-labelledby="gaming-article-title">
            <button className="tech-content-modal-close" onClick={() => setArticle(null)} type="button" aria-label="Cerrar artículo">×</button>
            <span className="tech-content-eyebrow">{article.category} / {article.read}</span>
            <h2 id="gaming-article-title">{article.title}</h2>
            <img className="tech-modal-image" src={article.image} alt={article.title} />
            <div className="gaming-article-tags">{article.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            {article.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            <div className="gaming-article-navigation">
              <button type="button" onClick={() => openAdjacentArticle(-1)}>← ANTERIOR</button>
              <button type="button" onClick={() => openAdjacentArticle(1)}>SIGUIENTE →</button>
            </div>
          </article>
        </div>
      )}

      {selected && (
        <div className="tech-content-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setDetail(null); }}>
          <article className="tech-content-modal" role="dialog" aria-modal="true" aria-labelledby="store-product-title">
            <button className="tech-content-modal-close" onClick={() => setDetail(null)} type="button" aria-label="Cerrar detalles">×</button>
            <span className="tech-content-eyebrow">{selected.category} / CATÁLOGO</span>
            <img className="tech-modal-image" src={selected.image} alt={selected.name} />
            <h2 id="store-product-title">{selected.name}</h2>
            <p>{selected.description}</p>
            <strong className="store-modal-price">{selected.price.toLocaleString("es-BO")} Bs</strong>
            <p>Disponibilidad: {selected.stock} unidades.</p>
            <button className="tech-content-modal-action" onClick={() => { add(selected.id); setDetail(null); }} type="button">AGREGAR AL CARRITO</button>
          </article>
        </div>
      )}

      {toast && <div className="store-toast" role="status">{toast}</div>}
    </div>
  );
}
