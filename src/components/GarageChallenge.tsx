 "use client";

import { useEffect, useMemo, useState } from "react";
import "./GarageChallenge.css";

type Challenge = {
  id: number;
  brand: string;
  model: string;
  year: string;
  category: string;
  difficulty: string;
  clues: string[];
  options: string[];
  answer: string;
  fact: string;
  image: string;
};

const challenges: Challenge[] = [
  {
    id: 1, brand: "Porsche", model: "911 Carrera RS 2.7", year: "1973", category: "Clásico alemán", difficulty: "LEYENDA",
    clues: ["Su famoso alerón trasero recibió un apodo relacionado con un animal.", "Fue desarrollado para homologar una versión de competición.", "Su nombre incluye la sigla RS y su motor es bóxer."],
    options: ["Porsche 911 Carrera RS 2.7", "Porsche 928 GTS", "BMW M3 E30", "Mercedes-Benz 300 SL"],
    answer: "Porsche 911 Carrera RS 2.7",
    fact: "El Carrera RS 2.7 es recordado por su ligereza y por el característico alerón conocido como cola de pato.",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: 2, brand: "Nissan", model: "Skyline GT-R R34", year: "1999", category: "JDM", difficulty: "ÉPICO",
    clues: ["Pertenece a una familia japonesa con larga historia deportiva.", "Su motor RB26DETT es uno de sus elementos más conocidos.", "Es apodado Godzilla por los aficionados."],
    options: ["Toyota Supra A80", "Nissan Skyline GT-R R34", "Mazda RX-7 FD", "Honda NSX"],
    answer: "Nissan Skyline GT-R R34",
    fact: "El R34 combina tracción integral ATTESA E-TS y el motor RB26DETT de seis cilindros en línea.",
    image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: 3, brand: "Ferrari", model: "F40", year: "1987", category: "Superdeportivo", difficulty: "LEYENDA",
    clues: ["Fue creado para celebrar un aniversario importante de la marca.", "Su carrocería utiliza materiales ligeros y su motor lleva dos turbocompresores.", "Fue el último modelo aprobado por Enzo Ferrari en vida."],
    options: ["Ferrari F40", "Ferrari Testarossa", "Ferrari 288 GTO", "Ferrari F50"],
    answer: "Ferrari F40",
    fact: "El F40 nació para celebrar los 40 años de Ferrari y priorizaba una experiencia de conducción muy directa.",
    image: "https://images.unsplash.com/photo-1592198084033-aade902d1b6d?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: 4, brand: "Ford", model: "Mustang Fastback", year: "1967", category: "Muscle car", difficulty: "CLÁSICO",
    clues: ["Es un icono estadounidense presentado en la década de 1960.", "Su silueta fastback se convirtió en una de las más reconocibles de su generación.", "Su emblema es un caballo al galope."],
    options: ["Chevrolet Camaro", "Dodge Charger", "Ford Mustang Fastback", "Pontiac GTO"],
    answer: "Ford Mustang Fastback",
    fact: "El Mustang ayudó a popularizar el concepto de pony car en Estados Unidos.",
    image: "https://images.unsplash.com/photo-1584345604476-8ec5d2e4e1f6?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: 5, brand: "Toyota", model: "Supra A80", year: "1993", category: "JDM", difficulty: "ÉPICO",
    clues: ["Es un deportivo japonés de la década de 1990.", "Su motor 2JZ-GTE es famoso por soportar grandes preparaciones.", "Su generación también es conocida como MK4."],
    options: ["Toyota Supra A80", "Nissan 300ZX", "Mitsubishi 3000GT", "Subaru Impreza 22B"],
    answer: "Toyota Supra A80",
    fact: "El 2JZ-GTE del Supra A80 ganó fama entre preparadores por su robustez y potencial.",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: 6, brand: "Lamborghini", model: "Countach", year: "1974", category: "Superdeportivo", difficulty: "LEYENDA",
    clues: ["Su diseño angular marcó la estética de los superdeportivos durante años.", "Popularizó una solución de puertas que se abren hacia arriba.", "Su nombre es una expresión de asombro del dialecto piamontés."],
    options: ["Lamborghini Miura", "Lamborghini Countach", "Ferrari 512 BB", "De Tomaso Pantera"],
    answer: "Lamborghini Countach",
    fact: "El Countach convirtió las puertas de tijera en una de las señas visuales más famosas de Lamborghini.",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: 7, brand: "BMW", model: "M3 E30", year: "1986", category: "Clásico alemán", difficulty: "ÉPICO",
    clues: ["Nació con una fuerte conexión con la competición de turismos.", "Su primera generación es conocida por su carrocería compacta y pasos de rueda marcados.", "Su código de chasis es E30."],
    options: ["BMW M5 E34", "Mercedes 190E 2.3-16", "BMW M3 E30", "Audi Quattro"],
    answer: "BMW M3 E30",
    fact: "El M3 E30 fue desarrollado para competir en campeonatos de turismos y se convirtió en un icono.",
    image: "https://images.unsplash.com/photo-1555215695-3004980adade?auto=format&fit=crop&w=1200&q=85"
  },
  {
    id: 8, brand: "Dodge", model: "Challenger", year: "1970", category: "Muscle car", difficulty: "CLÁSICO",
    clues: ["Es un muscle car estadounidense lanzado para competir en un mercado muy disputado.", "Compartió plataforma E-body con otro modelo de Plymouth.", "Su nombre evoca desafío y competición."],
    options: ["Dodge Challenger", "Ford Torino", "Chevrolet Chevelle", "AMC Javelin"],
    answer: "Dodge Challenger",
    fact: "El Challenger de primera generación destacó por ofrecer numerosas opciones de motores y acabados.",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=85"
  }
];

const STORAGE_KEY = "legends-garage-challenge-record";

export default function GarageChallenge() {
  const [round, setRound] = useState(0);
  const [clueIndex, setClueIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [record, setRecord] = useState(0);
  const [showFact, setShowFact] = useState(false);

  useEffect(() => {
    const saved = Number(window.localStorage.getItem(STORAGE_KEY) || 0);
    setRecord(Number.isFinite(saved) ? saved : 0);
  }, []);

  const current = challenges[round];
  const progress = useMemo(() => Math.round((round / challenges.length) * 100), [round]);

  const chooseAnswer = (option: string) => {
    if (answered || finished) return;
    setAnswered(option);
    if (option === current.answer) {
      const points = Math.max(100, 300 - clueIndex * 75);
      setScore((value) => value + points);
    }
    setShowFact(true);
  };

  const nextRound = () => {
    if (round === challenges.length - 1) {
      const finalScore = score;
      if (finalScore > record) {
        setRecord(finalScore);
        window.localStorage.setItem(STORAGE_KEY, String(finalScore));
      }
      setFinished(true);
      return;
    }
    setRound((value) => value + 1);
    setClueIndex(0);
    setAnswered(null);
    setShowFact(false);
  };

  const restart = () => {
    setRound(0);
    setClueIndex(0);
    setScore(0);
    setAnswered(null);
    setFinished(false);
    setShowFact(false);
  };

  return (
    <section className="gc-section" id="garage-challenge">
      <div className="gc-wrap">
        <div className="gc-heading">
          <div>
            <p className="gc-kicker">03 / DESAFÍO DEL COLECCIONISTA</p>
            <h2>GARAGE <span>CHALLENGE.</span></h2>
          </div>
          <p className="gc-heading-copy">Ocho máquinas. Ocho misterios. Demuestra cuánto sabes del mundo del motor.</p>
        </div>

        <div className="gc-panel">
          <div className="gc-panel-top">
            <div className="gc-brand"><span className="gc-mark">LG</span><span>CAZA DE LEYENDAS<small>IDENTIFICA EL AUTO MISTERIOSO</small></span></div>
            <div className="gc-record"><small>RÉCORD PERSONAL</small><strong>{record.toLocaleString("es-BO")} PTS</strong></div>
          </div>

          {finished ? (
            <div className="gc-finish">
              <span className="gc-finish-icon">🏆</span>
              <p className="gc-kicker">DESAFÍO COMPLETADO</p>
              <h3>{score >= 1600 ? "¡ERES UNA LEYENDA DEL MOTOR!" : "¡BUEN TRABAJO, COLECCIONISTA!"}</h3>
              <p>Terminaste las ocho rondas con <strong>{score.toLocaleString("es-BO")} puntos</strong>.</p>
              <p className="gc-finish-record">{score >= record ? "¡Nuevo récord personal!" : `Tu mejor marca sigue siendo ${record} puntos.`}</p>
              <button className="gc-primary" onClick={restart}>VOLVER A JUGAR ↗</button>
            </div>
          ) : (
            <>
              <div className="gc-status">
                <span>RONDA <b>{String(round + 1).padStart(2, "0")}</b> / 08</span>
                <div className="gc-progress"><i style={{ width: `${progress}%` }} /></div>
                <span><b>{score}</b> PTS</span>
              </div>

              <div className="gc-game-grid">
                <div className="gc-mystery">
                  <div className="gc-car-image">
                    <img src={answered ? current.image : "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85"} alt={answered ? current.model : "Automóvil misterioso"} />
                    {!answered && <div className="gc-image-mask"><span>?</span><small>IDENTIDAD RESERVADA</small></div>}
                    {answered && <div className="gc-reveal-tag">IDENTIFICADO</div>}
                  </div>
                  <div className="gc-car-caption"><span>{current.category.toUpperCase()}</span><b>{answered ? `${current.brand} ${current.model}` : "¿QUÉ AUTO ES?"}</b><small>{answered ? current.year : "MARCA · MODELO · GENERACIÓN"}</small></div>
                </div>

                <div className="gc-question">
                  <div className="gc-question-top"><span className="gc-kicker">PISTA {clueIndex + 1} / 03</span><span className={`gc-difficulty ${current.difficulty.toLowerCase()}`}>{current.difficulty}</span></div>
                  <h3>¿PUEDES RECONOCER<br />ESTA <em>LEYENDA?</em></h3>
                  <div className="gc-clue"><span>◈</span><p>{current.clues[clueIndex]}</p></div>
                  {!answered && (
                    <>
                      <div className="gc-options">
                        {current.options.map((option, index) => (
                          <button key={option} onClick={() => chooseAnswer(option)} className="gc-option">
                            <span>{String.fromCharCode(65 + index)}</span>{option}<b>↗</b>
                          </button>
                        ))}
                      </div>
                      <button className="gc-hint" disabled={clueIndex === 2} onClick={() => setClueIndex((value) => Math.min(2, value + 1))}>REVELAR OTRA PISTA <span>− PUNTOS</span></button>
                    </>
                  )}
                  {answered && (
                    <div className={`gc-feedback ${answered === current.answer ? "correct" : "incorrect"}`}>
                      <strong>{answered === current.answer ? "¡RESPUESTA CORRECTA!" : "NO ERA ESA LEYENDA"}</strong>
                      <p>{current.answer}</p>
                      {showFact && <small>{current.fact}</small>}
                      <button className="gc-primary" onClick={nextRound}>{round === challenges.length - 1 ? "VER RESULTADO FINAL ↗" : "SIGUIENTE VEHÍCULO ↗"}</button>
                    </div>
                  )}
                </div>
              </div>
              <div className="gc-panel-bottom"><span>CONOCIMIENTO AUTOMOVILÍSTICO / CULTURA / HISTORIA</span><span>LEGENDS GARAGE ®</span></div>
            </>
          )}
        </div>
        <p className="gc-footnote">Juego de conocimiento para entusiastas. Las puntuaciones se guardan localmente en este navegador.</p>
      </div>
    </section>
  );
}
