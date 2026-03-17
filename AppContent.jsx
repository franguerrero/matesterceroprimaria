import { useState } from "react";

const blocks = [
  {
    id: 1,
    title: "Bloque 1 - Empezamos",
    level: "2 medios - 2 dificiles",
    problems: [
      {
        id: "1A",
        difficulty: "Medio",
        text: "Lucia tenia 18 cromos y su tia le regala 12 mas. Quiere guardarlos en sobres de 5 cromos. Cuantos sobres completos puede llenar?",
        answer: 6,
        hint: "Primero suma 18 y 12. Despues divide entre 5.",
      },
      {
        id: "1B",
        difficulty: "Medio",
        text: "En clase hay 32 lapices y la maestra compra 8 mas. Los reparte en 5 mesas por igual. Cuantos lapices recibe cada mesa?",
        answer: 8,
        hint: "Suma los lapices y reparte el total entre 5 mesas.",
      },
      {
        id: "1C",
        difficulty: "Dificil",
        text: "Un kiosco recibe 54 revistas por la manana y 18 por la tarde. Las coloca en 8 montones iguales. Si sobran algunas, cuantas revistas quedan sin colocar?",
        answer: 0,
        hint: "Suma 54 y 18. Luego divide entre 8 y mira si sobra alguna.",
      },
      {
        id: "1D",
        difficulty: "Dificil",
        text: "En una granja recogen 63 huevos el lunes y 45 el martes. Los guardan en cajas de 9 huevos. Despues venden 4 cajas. Cuantos huevos quedan guardados?",
        answer: 72,
        hint: "Suma los huevos, divide entre 9 para saber las cajas, resta 4 cajas y vuelve a huevos.",
      },
    ],
  },
  {
    id: 2,
    title: "Bloque 2 - Un poco mas",
    level: "2 medios - 2 dificiles",
    problems: [
      {
        id: "2A",
        difficulty: "Medio",
        text: "Mario hace 7 fotos en cada paseo. Si sale 6 dias y luego borra 6 fotos repetidas, cuantas fotos buenas le quedan?",
        answer: 9,
        hint: "Multiplica 7 por 6 y despues resta 6.",
      },
      {
        id: "2B",
        difficulty: "Medio",
        text: "En una fiesta preparan 48 sandwichs y 24 zumos. Quieren hacer 6 mesas iguales con la misma cantidad de cada cosa. Cuantos sandwichs van en cada mesa?",
        answer: 8,
        hint: "Solo te preguntan por los sandwichs. Divide 48 entre 6.",
      },
      {
        id: "2C",
        difficulty: "Dificil",
        text: "Un autobus lleva 56 alumnos de excursion. En la siguiente parada suben 16 mas. Se reparten en 9 grupos iguales. Cuantos alumnos hay en cada grupo?",
        answer: 8,
        hint: "Suma los alumnos y divide el total entre 9 grupos.",
      },
      {
        id: "2D",
        difficulty: "Dificil",
        text: "Un camion transporta 90 naranjas y luego cargan 54 mas. Las meten en cajas de 8 naranjas. Si regalan 3 cajas, cuantas naranjas quedan en el camion?",
        answer: 96,
        hint: "Suma las naranjas, calcula cuantas cajas completas salen, resta 3 cajas y multiplica por 8.",
      },
    ],
  },
  {
    id: 3,
    title: "Bloque 3 - Nivel intermedio",
    level: "2 medios - 2 dificiles",
    problems: [
      {
        id: "3A",
        difficulty: "Medio",
        text: "Sara tiene 84 pegatinas y compra 12 mas. Las coloca en albumes de 8 pegatinas por pagina. Cuantas paginas completas llena?",
        answer: 12,
        hint: "Suma las pegatinas y divide entre 8.",
      },
      {
        id: "3B",
        difficulty: "Medio",
        text: "En el comedor preparan 9 bandejas con 6 manzanas en cada una. Al final se comen 45 manzanas. Cuantas manzanas quedan?",
        answer: 9,
        hint: "Multiplica 9 por 6 y despues resta 45.",
      },
      {
        id: "3C",
        difficulty: "Dificil",
        text: "En una excursion van 72 alumnos en 6 autobuses iguales. Al llegar, se unen 12 alumnos mas y ahora se reparten en 7 grupos iguales. Cuantos alumnos hay en cada grupo?",
        answer: 22,
        hint: "Primero averigua cuantos alumnos habia. Luego suma 12 y divide entre 7.",
      },
      {
        id: "3D",
        difficulty: "Dificil",
        text: "Una tienda prepara 144 caramelos en bolsas de 6. Luego hace 8 bolsas mas con otros caramelos iguales. Si vende 18 bolsas, cuantos caramelos le quedan?",
        answer: 84,
        hint: "Divide 144 entre 6 para saber cuantas bolsas habia, suma 8 bolsas, resta 18 y pasa a caramelos.",
      },
    ],
  },
  {
    id: 4,
    title: "Bloque 4 - Ya eres experto",
    level: "2 medios - 2 dificiles",
    problems: [
      {
        id: "4A",
        difficulty: "Medio",
        text: "Una maquina prepara 8 cajas con 9 yogures en cada una. Despues fabrica 18 yogures mas. Cuantos yogures tiene en total?",
        answer: 90,
        hint: "Multiplica 8 por 9 y luego suma 18.",
      },
      {
        id: "4B",
        difficulty: "Medio",
        text: "Un atleta corre 180 metros por la manana y 90 por la tarde. Si hace 6 vueltas iguales en total, cuantos metros mide cada vuelta?",
        answer: 50,
        hint: "Suma 180 y 90. Despues divide entre 6.",
      },
      {
        id: "4C",
        difficulty: "Dificil",
        text: "En una papeleria llegan 160 rotuladores y despues otros 56. Los guardan en cajas de 9. Si apartan 4 cajas para una oferta, cuantos rotuladores quedan en el almacen dentro de cajas completas?",
        answer: 180,
        hint: "Suma los rotuladores, divide entre 9 para saber cajas, resta 4 cajas y vuelve a rotuladores.",
      },
      {
        id: "4D",
        difficulty: "Dificil",
        text: "En una granja llenan 45 botellas de 4 litros y luego 9 botellas mas del mismo tamano. Si venden 21 botellas, cuantos litros quedan?",
        answer: 132,
        hint: "Suma las botellas, resta las que venden y multiplica por 4 litros.",
      },
    ],
  },
  {
    id: 5,
    title: "Bloque 5 - Reto final",
    level: "2 medios - 2 dificiles",
    problems: [
      {
        id: "5A",
        difficulty: "Medio",
        text: "Una editorial envia 240 cuentos a 6 colegios iguales. Antes de repartir, guarda 24 cuentos para la biblioteca. Cuantos cuentos recibe cada colegio?",
        answer: 40,
        hint: "Primero resta los 24 cuentos guardados. Luego divide entre 6 colegios.",
      },
      {
        id: "5B",
        difficulty: "Medio",
        text: "Un agricultor recoge 8 cajas con 9 manzanas en cada una y luego 18 manzanas sueltas mas. Si las reparte en 9 cestas iguales, cuantas manzanas van en cada cesta?",
        answer: 10,
        hint: "Multiplica 8 por 9, suma 18 y divide entre 9.",
      },
      {
        id: "5C",
        difficulty: "Dificil",
        text: "En 7 dias, una fabrica produce 56 botellas cada dia. Luego regala 42 botellas para una muestra. Las que quedan se guardan en cajas de 10. Cuantas cajas completas llenan?",
        answer: 35,
        hint: "Multiplica 56 por 7, resta 42 y divide entre 10.",
      },
      {
        id: "5D",
        difficulty: "Dificil",
        text: "Una cooperativa vende 48 bolsas de naranjas a 6 euros cada una y 24 bolsas mas a 5 euros. Luego reparte todo el dinero entre 8 socios. Cuanto recibe cada socio?",
        answer: 51,
        hint: "Calcula el dinero de cada grupo de bolsas, suma ambos importes y divide entre 8.",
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
            Practica con 5 bloques. En cada bloque hay 2 problemas medios y 2 dificiles. La division sigue siendo la
            idea principal, pero ahora tambien tendras que usar sumas, restas y multiplicaciones.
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
          <p>Lee despacio, marca los datos importantes y decide el orden de las operaciones. Muchas veces tendras que combinar division con suma, resta o multiplicacion.</p>
        </div>
        <div className="footer-highlight">Practicar cada dia ayuda muchisimo.</div>
      </section>
    </main>
  );
}
