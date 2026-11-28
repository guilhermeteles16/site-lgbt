const questions = [
  { q: "O que significa a sigla LGBTQIA+?",
    a: ["Uma sigla que representa diferentes orientações sexuais e identidades de gênero", "Uma organização internacional", "Um movimento musical", "Uma instituição de ensino"],
    e: "A sigla reúne lésbicas, gays, bissexuais, transgêneros, queer, intersexo e assexuais. O “+” inclui outras identidades e orientações." },
  { q: "Em que ano aconteceu a Revolta de Stonewall?",
    a: ["1969", "1950", "1985", "2000"],
    e: "Em junho de 1969, frequentadores do bar Stonewall Inn, em Nova York, reagiram a uma ação policial. O episódio virou um marco do movimento." },
  { q: "O que é identidade de gênero?",
    a: ["A forma como uma pessoa se identifica em relação ao gênero", "A profissão de uma pessoa", "O estilo de roupa de alguém", "A nacionalidade de uma pessoa"],
    e: "Identidade de gênero é como a pessoa se reconhece, e não depende de roupas, aparência ou da orientação sexual." },
  { q: "Em que ano os cartórios brasileiros passaram a ser obrigados a celebrar casamentos civis entre pessoas do mesmo sexo?",
    a: ["2013", "2005", "2010", "2020"],
    e: "Em 2013, uma resolução do Conselho Nacional de Justiça (CNJ) proibiu os cartórios de recusarem esses casamentos." },
  { q: "Qual decisão o STF tomou em 2019?",
    a: ["Enquadrou a homofobia e a transfobia na lei de combate ao racismo", "Retirou a homossexualidade da lista de doenças", "Criou um feriado nacional do Orgulho", "Autorizou os cartórios a recusarem casamentos"],
    e: "Em 2019, o STF decidiu que atos de homofobia e transfobia se enquadram na lei do racismo, até que exista uma lei específica." },
  { q: "Qual destas atitudes ajuda a combater o preconceito?",
    a: ["Respeitar as diferenças e combater a discriminação", "Fazer piadas sobre a orientação sexual de alguém", "Excluir pessoas diferentes", "Ignorar situações de violência"],
    e: "Respeito, informação e acolhimento fazem diferença no dia a dia. Piadas preconceituosas e omissão alimentam a discriminação." },
  { q: "Qual é a importância da representatividade LGBTQIA+?",
    a: ["Dar visibilidade, reconhecimento e espaço para diferentes pessoas", "Incentivar a competição entre pessoas", "Separar a sociedade em grupos", "Criar diferenças entre os cidadãos"],
    e: "Quando as pessoas se veem na música, no cinema, na política e na ciência, fica mais fácil se aceitar e ser respeitada." },
  { q: "Qual canal gratuito recebe denúncias de violações de direitos humanos, inclusive contra pessoas LGBTQIA+?",
    a: ["Disque 100", "Disque 10", "Disque 1000", "Disque 900"],
    e: "O Disque 100 (Disque Direitos Humanos) funciona todos os dias e é gratuito." }
];

let current = 0, points = 0, answered = false, order = [];

const $ = (id) => document.getElementById(id);
const el = { q: $("question"), answers: $("answers"), next: $("next-button"), num: $("question-number"),
  score: $("score"), bar: $("progress-bar"), content: $("quiz-content"), result: $("result"), feedback: $("feedback") };

function shuffle(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function showQuestion() {
  answered = false;
  const item = questions[current];
  el.q.textContent = item.q;
  el.num.textContent = `Pergunta ${current + 1} de ${questions.length}`;
  el.score.textContent = `Pontos: ${points}`;
  el.bar.style.width = `${((current + 1) / questions.length) * 100}%`;
  el.feedback.textContent = "";
  el.answers.innerHTML = "";
  el.next.disabled = true;
  el.next.textContent = current === questions.length - 1 ? "Ver resultado →" : "Próxima pergunta →";

  order = shuffle(item.a.map((text, i) => ({ text, ok: i === 0 })));
  order.forEach((opt) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "answer-button";
    b.textContent = opt.text;
    b.addEventListener("click", () => choose(opt, b));
    el.answers.appendChild(b);
  });
}

function choose(opt, button) {
  if (answered) return;
  answered = true;
  if (opt.ok) points++;

  [...el.answers.children].forEach((b, i) => {
    b.disabled = true;
    if (order[i].ok) b.classList.add("correct");
    else if (b === button) b.classList.add("wrong");
  });

  el.feedback.textContent = (opt.ok ? "Correto! " : "Quase! ") + questions[current].e;
  el.score.textContent = `Pontos: ${points}`;
  el.next.disabled = false;
  el.next.focus();
}

el.next.addEventListener("click", () => {
  current++;
  current < questions.length ? showQuestion() : showResult();
});

function showResult() {
  el.content.style.display = "none";
  el.result.style.display = "block";
  const total = questions.length;
  $("result-score").textContent = `Você acertou ${points} de ${total} perguntas!`;
  const ratio = points / total;
  $("result-message").textContent =
    ratio === 1 ? "Excelente! Você conhece muito sobre diversidade e direitos humanos!" :
    ratio >= 0.7 ? "Muito bem! Você demonstrou um bom conhecimento sobre o assunto!" :
    ratio >= 0.4 ? "Bom começo! Continue aprendendo sobre diversidade e respeito!" :
    "Que tal explorar as outras páginas do site para aprender mais?";
}

function restartQuiz() {
  current = 0; points = 0;
  el.content.style.display = "block";
  el.result.style.display = "none";
  showQuestion();
}

$("restart-button").addEventListener("click", restartQuiz);
showQuestion();
