"use client";

import Image from "next/image";
import TechFacts from "@/components/TechFacts";
import TechContent from "@/components/TechContent";
import { StoreProvider } from "@/components/StoreContext";
import { StoreHeaderActions, StoreCartDrawer } from "@/components/StoreUI";
import "./StoreTheme.css";
import { useEffect, useState } from "react";

const skills = [
  { name: "HTML5", level: "Estructura web", icon: "⌘" },
  { name: "CSS3", level: "Diseño y estilos", icon: "◈" },
  { name: "JavaScript", level: "Interactividad", icon: "JS" },
  { name: "React", level: "Componentes", icon: "⚛" },
  { name: "Next.js", level: "Desarrollo web", icon: "▲" },
  { name: "TypeScript", level: "Tipado", icon: "TS" },
  { name: "Git", level: "Versionamiento", icon: "⑂" },
  { name: "Responsive", level: "Adaptabilidad", icon: "▣" },
];

const projects = [
  { number: "01", title: "Tienda tecnológica", category: "DESARROLLO WEB", description: "Catálogo tecnológico con categorías, carrito de compras y experiencia adaptable.", tags: ["Next.js", "React", "TypeScript"], icon: "◈" },
  { number: "02", title: "Panel de estadísticas", category: "ANÁLISIS DE DATOS", description: "Panel administrativo con indicadores, estadísticas, gráficos y gestión de información.", tags: ["React", "Gráficos", "Panel"], icon: "▥" },
  { number: "03", title: "Laboratorio web", category: "PROYECTO EDUCATIVO", description: "Espacio de aprendizaje con ejemplos prácticos, formularios y ejercicios interactivos.", tags: ["HTML", "CSS", "JavaScript"], icon: "⌘" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("HTML");
  const [sent, setSent] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const saved = window.localStorage.getItem("webb-theme");
    if (saved === "light" || saved === "dark") setTheme(saved);
  }, []);

  function toggleTheme() {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      window.localStorage.setItem("webb-theme", next);
      return next;
    });
  }

  const codeExamples: Record<string, string> = {
    HTML: '<section class="experience">\n  <h1>Build something great.</h1>\n  <p>Ideas become digital experiences.</p>\n  <button>Explore projects</button>\n</section>',
    CSS: '.experience {\n  display: flex;\n  min-height: 100vh;\n  align-items: center;\n  background: #080b0d;\n  color: #00d889;\n}',
    JS: 'const createExperience = () => {\n  const project = {\n    name: "WEBB.PARCIAL",\n    interactive: true\n  };\n  return project;\n};',
  };

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <StoreProvider>
    <main className={`webb-site theme-${theme}`}>
      <header className="navbar">
        <a href="#home" className="brand">
          <span className="brand-logo">
            <Image src="/images/logo-escarabajo-icon.png" alt="Escarabajo Tech Zone" width={38} height={38} priority />
          </span>
          <span>WEBB<span className="brand-dot">.</span>PARCIAL</span>
        </a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú">
          {menuOpen ? "✕" : "☰"}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["Inicio", "Nosotros", "Habilidades", "Proyectos", "Gaming", "Tienda", "Contacto"].map((item) => {
            const destinations: Record<string, string> = { Inicio: "home", Nosotros: "about", Habilidades: "skills", Proyectos: "projects", Gaming: "gaming-zone", Tienda: "tienda", Contacto: "contact" };
            return <a key={item} href={`#${destinations[item]}`} onClick={() => setMenuOpen(false)}>{item}</a>;
          })}
        </nav>
        <div className="navbar-actions">
          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label="Cambiar tema"><span>{theme === "dark" ? "☀" : "☾"}</span><small>{theme === "dark" ? "MODO CLARO" : "MODO OSCURO"}</small></button>
          <StoreHeaderActions />
          <div className="online-status"><span /> EN LÍNEA</div>
        </div>
      </header>

      <section className="hero section-container" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> DESARROLLO WEB / PORTAFOLIO</div>
          <h1>CREO<br /><span>EXPERIENCIAS</span><br />DIGITALES<span className="code-mark">{" </>"}</span></h1>
          <p className="hero-tagline">CÓDIGO LIMPIO. DISEÑO MODERNO.<br /><span>RESULTADOS REALES.</span></p>
          <p className="hero-description">Explorando el desarrollo web mediante tecnología, creatividad e innovación. Un proyecto integrador que reúne lo aprendido en Programación Web I.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">EXPLORAR PROYECTOS <span>↗</span></a>
            <a className="button-secondary" href="#about">CONOCER MÁS</a>
          </div>
          <div className="hero-stats">
            <div><strong>08<span>+</span></strong><small>TECH SKILLS</small></div>
            <div><strong>03</strong><small>PROJECTS</small></div>
            <div><strong>100<span>%</span></strong><small>CREATIVITY</small></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="floating-code code-window">
            <div className="window-top"><span /><span /><span /><small>portfolio.tsx</small></div>
            <pre><span className="syntax-purple">const</span> developer = {"{"}{"\n"}  name: <span className="syntax-green">"WEBB.PARCIAL"</span>,{"\n"}  passion: <span className="syntax-green">"Development"</span>,{"\n"}  creativity: <span className="syntax-orange">true</span>,{"\n"}  future: <span className="syntax-green">"Building..."</span>{"\n"}{"}"};</pre>
          </div>
          <div className="mascot-stage">
            <div className="mascot-glow" />
            <Image className="mascot-image" src="/images/logo-escarabajo-icon.png" alt="Mascota escarabajo tecnológico" width={270} height={270} priority />
            <div className="mascot-caption"><span /> IDENTIDAD DE MARCA / ACTIVA</div>
          </div>
          <div className="floating-code info-window">
            <div className="window-top"><span /><span /><span /><small>about.me</small></div>
            <p className="info-title">Desarrollo con pasión</p>
            <p>Creando experiencias digitales modernas y adaptables.</p>
            <div className="info-metric"><strong>∞</strong><small>IDEAS POR CREAR</small></div>
          </div>
          <div className="visual-label label-top">{"<"} CODE / CREATE {"/>"}</div>
          <div className="visual-label label-bottom">DISEÑANDO EL FUTURO <span>✳</span></div>
        </div>
      </section>

      <section className="benefits section-container">
        <div className="benefit"><span>ϟ</span><div><strong>RÁPIDO Y ESCALABLE</strong><small>Experiencias web optimizadas y adaptables.</small></div></div>
        <div className="benefit"><span>◇</span><div><strong>LIMPIO Y MODERNO</strong><small>Diseño limpio y código organizado.</small></div></div>
        <div className="benefit"><span>▱</span><div><strong>TECNOLOGÍA ACTUAL</strong><small>Tecnologías actuales para construir el futuro.</small></div></div>
        <div className="benefit"><span>◎</span><div><strong>ENFOCADO EN EL USUARIO</strong><small>Experiencias pensadas para las personas.</small></div></div>
      </section>

      <section className="section-container content-section" id="about">
        <div className="section-heading">
          <div><span className="eyebrow">01 / SOBRE EL PROYECTO</span><h2>CREAR CON <span>PURPOSE.</span></h2></div>
          <p>La tecnología es una herramienta para transformar ideas en experiencias digitales.</p>
        </div>
        <div className="about-grid">
          <article className="about-card">
            <span className="card-index">¿QUIÉNES SOMOS?</span>
            <h3>Creatividad +<br /><span>Technology.</span></h3>
            <p>Este proyecto integrador representa el aprendizaje, la práctica y la exploración de tecnologías para el desarrollo de sitios web modernos.</p>
            <a href="#contact">CONECTEMOS ↗</a>
          </article>
          <article className="about-card about-terminal">
            <div className="window-top"><span /><span /><span /><small>developer.config</small></div>
            <pre><span className="syntax-purple">const</span> profile = {"{"}{"\n"}  focus: <span className="syntax-green">"Web Development"</span>,{"\n"}  mindset: <span className="syntax-green">"Creative"</span>,{"\n"}  learning: <span className="syntax-orange">true</span>,{"\n"}  status: <span className="syntax-green">"Always building"</span>{"\n"}{"}"};</pre>
          </article>
          <article className="about-card about-numbers">
            <span className="card-index">NUESTRO ENFOQUE</span>
            <div><strong>01</strong><span>Learn by doing</span></div>
            <div><strong>02</strong><span>Build with purpose</span></div>
            <div><strong>03</strong><span>Improve continuously</span></div>
          </article>
        </div>
      </section>

      <section className="section-container content-section" id="skills">
        <div className="section-heading">
          <div><span className="eyebrow">02 / TECNOLOGÍAS</span><h2>HERRAMIENTAS Y <span>SKILLS.</span></h2></div>
          <p>Herramientas y conceptos que forman parte de nuestro entorno de desarrollo.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <article className="skill-card" key={skill.name}>
              <span className="skill-icon">{skill.icon}</span>
              <div><strong>{skill.name}</strong><small>{skill.level}</small></div>
              <span className="skill-number">0{index + 1}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section-container content-section lab-section">
        <div className="section-heading">
          <div><span className="eyebrow">03 / LABORATORIO DE CÓDIGO</span><h2>EXPERIMENTA. <span>CREATE.</span></h2></div>
          <p>Explora fragmentos de código y descubre cómo se construyen las experiencias web.</p>
        </div>
        <div className="playground">
          <div className="playground-top"><div><span /><span /><span /></div><small>interactive-code-lab</small><span className="playground-live">● LIVE PREVIEW</span></div>
          <div className="playground-tabs">
            {["HTML", "CSS", "JS"].map((tab) => <button className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)} key={tab}>{tab}</button>)}
          </div>
          <div className="playground-code"><div className="line-numbers">1<br />2<br />3<br />4<br />5<br />6<br />7</div><pre>{codeExamples[activeTab]}</pre></div>
          <div className="playground-footer"><span>● Code example</span><span>WEBB.PARCIAL / LAB</span></div>
        </div>
      </section>

      <section className="section-container content-section" id="projects">
        <div className="section-heading">
          <div><span className="eyebrow">04 / PROYECTOS DESTACADOS</span><h2>PROYECTOS QUE <span>SPEAK.</span></h2></div>
          <p>Soluciones y demostraciones que convierten conceptos en experiencias.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-preview"><div className="window-top"><span /><span /><span /><small>{project.category.toLowerCase()}</small></div><div className="preview-icon">{project.icon}</div><div className="preview-lines"><i /><i /><i /></div><span className="preview-number">{project.number}</span></div>
              <div className="project-content"><span className="eyebrow">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
            </article>
          ))}
        </div>
      </section>

      <TechFacts />
      <TechContent />
      <StoreCartDrawer />

      <section className="section-container contact-section" id="contact">
        <div className="contact-copy"><span className="eyebrow">08 / GET IN TOUCH</span><h2>CONSTRUYAMOS<br /><span>JUNTOS.</span></h2><p>¿Tienes una idea, una consulta o una propuesta? Escríbenos mediante este formulario de demostración.</p><div className="contact-status"><span /> DISPONIBLES PARA NUEVAS IDEAS</div></div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Envíanos un mensaje <span>↗</span></h3>
          <label>TU NOMBRE<input required minLength={2} placeholder="Escribe tu nombre" /></label>
          <label>CORREO ELECTRÓNICO<input required type="email" placeholder="correo@ejemplo.com" /></label>
          <label>ASUNTO<select required defaultValue=""><option value="" disabled>Selecciona un tema</option><option>Consulta académica</option><option>Proyecto web</option><option>Colaboración</option><option>Otro</option></select></label>
          <label>MENSAJE<textarea required minLength={10} rows={4} placeholder="Cuéntanos tu idea..." /></label>
          <button className="button-primary" type="submit">ENVIAR MENSAJE ↗</button>
          {sent && <p className="form-success">¡Formulario validado! Esta demostración todavía no envía correos.</p>}
        </form>
      </section>

      <footer className="footer section-container">
        <a href="#home" className="brand"><span className="brand-logo"><Image src="/images/logo-escarabajo-icon.png" alt="" width={30} height={30} /></span>WEBB<span className="brand-dot">.</span>PARCIAL</a>
        <p>DISEÑADO CON PROPÓSITO. CREADO CON CÓDIGO.</p>
        <a href="#home">VOLVER ARRIBA ↑</a>
        <small>© 2026 WEBB.PARCIAL · PROGRAMACIÓN WEB I</small>
      </footer>
    </main>
    </StoreProvider>
  );
}
