import { useState } from "react";

const blocks = [
  {
    id: 1,
    title: "Bloque 1 - Empezamos",
    level: "2 faciles - 1 medio - 1 dificil",
    problems: [
      {
        id: "1A",
        difficulty: "Facil",
        text: "Lucia tiene 24 cromos y los guarda en sobres de 4 cromos. Cuantos sobres necesita?",
        answer: 6,
        hint: "Piensa: 24 / 4",
      },
      {
        id: "1B",
        difficulty: "Facil",
        text: "En una caja caben 5 pelotas. Si hay 35 pelotas, cuantas cajas completas se pueden llenar?",
        answer: 7,
        hint: "Piensa: 35 / 5",
      },
      {
        id: "1C",
        difficulty: "Medio",
        text: "Una biblioteca tiene 72 libros y quiere colocarlos en 8 estantes iguales. Cuantos libros ira en cada estante?",
        answer: 9,
        hint: "Reparte 72 en 8 partes iguales",
      },
      {
        id: "1D",
        difficulty: "Dificil",
        text: "Una granja recoge 96 huevos y los guarda en cajas de 6 huevos. Despues vende 5 cajas. Cuantas cajas le quedan?",
        answer: 11,
        hint: "Primero calcula cuantas cajas llena y luego resta 5",
      },
    ],
  },
  {
    id: 2,
    title: "Bloque 2 - Un poco mas",
    level: "2 faciles - 1 medio - 1 dificil",
    problems: [
      {
        id: "2A",
        difficulty: "Facil",
        text: "Mario ha hecho 54 fotos en 6 horas, siempre el mismo numero cada hora. Cuantas fotos hace cada hora?",
        answer: 9,
        hint: "54 / 6",
      },
      {
        id: "2B",
        difficulty: "Facil",
        text: "Hay 63 galletas y se reparten en 9 platos iguales. Cuantas galletas van en cada plato?",
        answer: 7,
        hint: "63 / 9",
      },
      {
        id: "2C",
        difficulty: "Medio",
        text: "Un cine vende 84 entradas y las reparte entre 7 filas con el mismo numero de personas. Cuantas personas hay en cada fila?",
        answer: 12,
        hint: "84 / 7",
      },
      {
        id: "2D",
        difficulty: "Dificil",
        text: "Un camion transporta 144 naranjas en cajas de 8. En una parada deja 6 cajas. Cuantas naranjas siguen en el camion?",
        answer: 96,
        hint: "Primero calcula cuantas cajas hay. Luego resta 6 cajas y pasa a naranjas",
      },
    ],
  },
  {
    id: 3,
    title: "Bloque 3 - Nivel intermedio",
    level: "2 faciles - 1 medio - 1 dificil",
    problems: [
      {
        id: "3A",
        difficulty: "Facil",
        text: "Sara tiene 120 pegatinas y las pega en hojas de 10 pegatinas. Cuantas hojas completa?",
        answer: 12,
        hint: "120 / 10",
      },
      {
        id: "3B",
        difficulty: "Facil",
        text: "Un colegio compra 81 lapices para 9 mesas iguales. Cuantos lapices recibe cada mesa?",
        answer: 9,
        hint: "81 / 9",
      },
      {
        id: "3C",
        difficulty: "Medio",
        text: "En una excursion viajan 132 alumnos en 6 autobuses iguales. Cuantos alumnos van en cada autobus?",
        answer: 22,
        hint: "132 / 6",
      },
      {
        id: "3D",
        difficulty: "Dificil",
        text: "Una tienda tiene 240 caramelos. Los mete en bolsas de 5 caramelos y regala 8 bolsas. Cuantos caramelos le quedan?",
        answer: 200,
        hint: "Primero calcula cuantas bolsas puede hacer. Despues quita 8 bolsas y vuelve a caramelos",
      },
    ],
  },
  {
    id: 4,
    title: "Bloque 4 - Ya eres experto",
    level: "2 faciles - 1 medio - 1 dificil",
    problems: [
      {
        id: "4A",
        difficulty: "Facil",
        text: "Una maquina envasa 180 yogures en paquetes de 9. Cuantos paquetes forma?",
        answer: 20,
        hint: "180 / 9",
      },
      {
        id: "4B",
        difficulty: "Facil",
        text: "Un atleta recorre 250 metros en 5 vueltas iguales. Cuantos metros hace en cada vuelta?",
        answer: 50,
        hint: "250 / 5",
      },
      {
        id: "4C",
        difficulty: "Medio",
        text: "En una papeleria venden 216 rotuladores en cajas de 8. Cuantas cajas completas han vendido?",
        answer: 27,
        hint: "216 / 8",
      },
      {
        id: "4D",
        difficulty: "Dificil",
        text: "En una granja hay 315 litros de leche. Se llenan botellas de 5 litros y luego se venden 17 botellas. Cuantos litros quedan?",
        answer: 230,
        hint: "315 / 5 para saber botellas. Resta 17 botellas. Luego multiplica por 5",
      },
    ],
  },
  {
    id: 5,
    title: "Bloque 5 - Reto final",
    level: "2 faciles - 1 medio - 1 dificil",
    problems: [
      {
        id: "5A",
        difficulty: "Facil",
        text: "Una editorial reparte 360 cuentos en 9 colegios iguales. Cuantos cuentos recibe cada colegio?",
        answer: 40,
        hint: "360 / 9",
      },
      {
        id: "5B",
        difficulty: "Facil",
        text: "Un agricultor recoge 420 manzanas y las coloca en cajas de 7. Cuantas cajas llena?",
        answer: 60,
        hint: "420 / 7",
      },
      {
        id: "5C",
        difficulty: "Medio",
        text: "En 8 dias, una fabrica produce 504 botellas iguales cada dia. Cuantas botellas fabrica al dia?",
        answer: 63,
        hint: "504 / 8",
      },
      {
        id: "5D",
        difficulty: "Dificil",
        text: "Una cooperativa gana 560 euros vendiendo bolsas de naranjas a 8 euros cada una. Si reparte el dinero entre 7 socios a partes iguales, cuanto recibe cada socio?",
        answer: 10,
        hint: "Primero averigua cuantas bolsas vendieron. Despues reparte ese numero entre 7 socios",
      },
    ],
  },
];

const badgeStyles = {
  Facil: "badge badge-easy",
  Medio: "badge badge-medium",
  Dificil: "badge badge-hard",
};

function createAnswers() {
  return Object.fromEntries(blocks.flatMap((block) => block.problems.map((problem) => [problem.id, ""])));
}

function createFlags(defaultValue) {
  return Object.fromEntries(
    blocks.flatMap((block) => block.problems.map((problem) => [problem.id, defaultValue])),
  );
}

function ProblemCard({ problem, value, onAnswerChange, checked, isCorrect, onCheck, onToggleHint, showHint }) {
  return (
    <article className="problem-card">
      <header className="problem-header">
        <p className="problem-code">{problem.id}</p>
        <span className={badgeStyles[problem.difficulty]}>{problem.difficulty}</span>
      </header>

      <p className="problem-text">{problem.text}</p>

      <div className="problem-actions">
        <input
          type="number"
          inputMode="numeric"
          placeholder="Escribe tu respuesta"
          value={value}
          onChange={(event) => onAnswerChange(event.target.value)}
          className="answer-input"
        />

        <div className="button-row">
          <button type="button" className="button button-primary" onClick={onCheck}>
            Comprobar
          </button>
          <button type="button" className="button button-secondary" onClick={onToggleHint}>
            Pista
          </button>
        </div>
      </div>

      {showHint && (
        <div className="hint-box">
          <strong>Pista:</strong> {problem.hint}
        </div>
      )}

      {checked && (
        <div className={isCorrect ? "result-box result-success" : "result-box result-error"}>
          {isCorrect ? "Muy bien. Respuesta correcta." : `Todavia no. La respuesta correcta es ${problem.answer}.`}
        </div>
      )}
    </article>
  );
}

export default function App() {
  const [answers, setAnswers] = useState(() => createAnswers());
  const [checked, setChecked] = useState(() => createFlags(false));
  const [hints, setHints] = useState(() => createFlags(false));

  const allProblems = blocks.flatMap((block) => block.problems);
  const correctCount = allProblems.filter(
    (problem) => checked[problem.id] && Number(answers[problem.id]) === problem.answer,
  ).length;
  const progress = Math.round((correctCount / allProblems.length) * 100);

  const resetAll = () => {
    setAnswers(createAnswers());
    setChecked(createFlags(false));
    setHints(createFlags(false));
  };

  return (
    <main className="app-shell">
      <section className="hero-card reveal">
        <div className="hero-copy">
          <div className="hero-pill">Matematicas - 3o de Primaria</div>
          <h1>Entrenador de problemas</h1>
          <p>
            Practica con 5 bloques. En cada bloque hay 2 problemas faciles, 1 medio y 1 dificil. La dificultad sube
            poco a poco para que puedas ganar seguridad antes del reto final.
          </p>
        </div>

        <aside className="progress-card">
          <div className="progress-topline">
            <span>Progreso</span>
            <span>
              {correctCount} / {allProblems.length}
            </span>
          </div>
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="progress-footer">
            <p className="progress-value">{progress}% completado</p>
            <button type="button" className="button button-secondary" onClick={resetAll}>
              Reiniciar
            </button>
          </div>
        </aside>
      </section>

      <div className="blocks-grid">
        {blocks.map((block, index) => (
          <section key={block.id} className="block-card reveal" style={{ animationDelay: `${index * 0.08}s` }}>
            <header className="block-header">
              <div>
                <h2>{block.title}</h2>
                <p>{block.level}</p>
              </div>
              <span className="block-counter">
                Bloque {block.id} de {blocks.length}
              </span>
            </header>

            <div className="problems-grid">
              {block.problems.map((problem) => {
                const isCorrect = Number(answers[problem.id]) === problem.answer;
                return (
                  <ProblemCard
                    key={problem.id}
                    problem={problem}
                    value={answers[problem.id]}
                    onAnswerChange={(value) =>
                      setAnswers((previous) => ({
                        ...previous,
                        [problem.id]: value,
                      }))
                    }
                    checked={checked[problem.id]}
                    isCorrect={isCorrect}
                    onCheck={() =>
                      setChecked((previous) => ({
                        ...previous,
                        [problem.id]: true,
                      }))
                    }
                    onToggleHint={() =>
                      setHints((previous) => ({
                        ...previous,
                        [problem.id]: !previous[problem.id],
                      }))
                    }
                    showHint={hints[problem.id]}
                  />
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <section className="footer-card reveal">
        <div>
          <h2>Consejo final</h2>
          <p>Lee despacio, marca los datos importantes y piensa que operacion necesitas hacer primero. En los problemas dificiles casi siempre hay dos pasos.</p>
        </div>
        <div className="footer-highlight">Practicar cada dia ayuda muchisimo.</div>
      </section>
    </main>
  );
}
