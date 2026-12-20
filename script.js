const QUIZ_QUESTIONS = [
  {
    id: "carta",
    question: "1. Qual carta chama mais a sua intuição neste exato momento?",
    options: [
      { icon: "☀️", label: "O Sol — Sinto que está na hora de brilhar e vencer", value: "sol" },
      { icon: "🌙", label: "A Lua — Sinto mistérios e verdades ocultas ao meu redor", value: "lua" },
      { icon: "⭐", label: "A Estrela — Busco renovação, esperança e caminho aberto", value: "estrela" },
      { icon: "⚡", label: "A Torre — Quero cortar o que não presta e recomeçar forte", value: "torre" }
    ]
  },
  {
    id: "area",
    question: "2. Qual área da sua vida está pedindo uma resposta das cartas hoje?",
    options: [
      { icon: "💰", label: "Dinheiro, trabalho e prosperidade", value: "prosperidade" },
      { icon: "❤️", label: "Amor, relacionamentos e reciprocidade", value: "amor" },
      { icon: "🎭", label: "Amizades, inveja e pessoas falsas ao meu redor", value: "falsidade" },
      { icon: "🕯️", label: "Paz espiritual, saúde e proteção de caminho", value: "protecao" }
    ]
  },
  {
    id: "energia",
    question: "3. Quando você sente uma energia pesada perto de alguém, o que costuma fazer?",
    options: [
      { icon: "👁️", label: "Percebo na hora e me afasto em silêncio", value: "intuitiva" },
      { icon: "🤍", label: "Tento relevar e acabo dando uma segunda chance", value: "confiante" },
      { icon: "🪞", label: "Só descubro a verdade quando a máscara da pessoa cai", value: "desprevenida" },
      { icon: "🔥", label: "Corto o vínculo sem medo de perder ninguém", value: "firme" }
    ]
  },
  {
    id: "elemento",
    question: "4. Qual elemento você sente que rege o seu momento atual?",
    options: [
      { icon: "🔥", label: "Fogo — Coragem, impulso e desejo de virada", value: "fogo" },
      { icon: "🌊", label: "Água — Emoções profundas e intuição forte", value: "agua" },
      { icon: "🌬️", label: "Ar — Decisões difíceis e busca por clareza", value: "ar" },
      { icon: "🌿", label: "Terra — Foco em estabilidade e colheita real", value: "terra" }
    ]
  },
  {
    id: "desejo",
    question: "5. O que você mais deseja que as cartas confirmem para o seu ano?",
    options: [
      { icon: "👑", label: "Uma grande conquista financeira e reconhecimento", value: "conquista" },
      { icon: "🛡️", label: "Afastar pessoas falsas e blindar a minha vida", value: "blindagem" },
      { icon: "💞", label: "Viver um amor verdadeiro, leve e leal", value: "uniao" },
      { icon: "✨", label: "Uma reviravolta positiva que mude tudo de lugar", value: "virada" }
    ]
  }
];

const ARCANA_MAP = {
  sol: {
    title: "Arcano XIX — O Sol da Revelação",
    arcana: "O Sol (XIX) • Clareza & Vitória",
    window: "Nos próximos 30 a 60 dias"
  },
  lua: {
    title: "Arcano XVIII — A Lua & Os Segredos",
    arcana: "A Lua (XVIII) • Intuição & Verdade",
    window: "Ao longo dos próximos 45 dias"
  },
  estrela: {
    title: "Arcano XVII — A Estrela de Caminho Aberto",
    arcana: "A Estrela (XVII) • Renovação & Sorte",
    window: "No próximo ciclo de 2 meses"
  },
  torre: {
    title: "Arcano XVI — A Torre Libertadora",
    arcana: "A Torre (XVI) • Corte & Recomeço",
    window: "De forma rápida nas próximas semanas"
  }
};

const AREA_TEXT = {
  prosperidade: {
    focus: "no seu campo financeiro e profissional",
    blessing: "uma oportunidade de dinheiro e crescimento que vai destravar o que estava parado"
  },
  amor: {
    focus: "na sua vida amorosa",
    blessing: "uma conexão sincera com entrega real, longe de jogos e incertezas"
  },
  falsidade: {
    focus: "nas suas amizades e alianças próximas",
    blessing: "uma limpeza espiritual que vai deixar ao seu lado apenas quem torce por você"
  },
  protecao: {
    focus: "na sua paz e proteção espiritual",
    blessing: "um período raro de equilíbrio, alívio e proteção contra olho gordo"
  }
};

const ALERT_BY_ENERGY = {
  intuitiva: "Sua intuição vai acertar: observe quem muda o olhar quando você conta uma boa notícia.",
  confiante: "Alerta das cartas: não ignore sinais pequenos — alguém próximo pode estar usando duas caras.",
  desprevenida: "Alerta máximo de falsidade: uma máscara vai cair perto de você antes que você se prejudique.",
  firme: "Corte certeiro: você vai descobrir uma conversa pelas costas e encerrar o ciclo na hora."
};

let currentStep = 0;
const answers = new Array(QUIZ_QUESTIONS.length).fill(null);

const stepLabel = document.getElementById("quiz-step-label");
const percentLabel = document.getElementById("quiz-percent-label");
const progressBar = document.getElementById("quiz-progress-bar");
const progressFill = document.getElementById("quiz-progress-fill");
const progressWrap = document.getElementById("quiz-progress-wrap");

const quizStage = document.getElementById("quiz-stage");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const prevBtn = document.getElementById("quiz-prev-btn");

const quizLoading = document.getElementById("quiz-loading");
const quizResult = document.getElementById("quiz-result");
const resultTitle = document.getElementById("result-title");
const resultStatement = document.getElementById("result-statement");
const resultArcana = document.getElementById("result-arcana");
const resultAlert = document.getElementById("result-alert");
const resultWindow = document.getElementById("result-window");
const copyBtn = document.getElementById("copy-result-btn");
const copyFeedback = document.getElementById("copy-feedback");

function renderQuestion() {
  const total = QUIZ_QUESTIONS.length;
  const current = QUIZ_QUESTIONS[currentStep];
  const pct = Math.round(((currentStep + 1) / total) * 100);

  stepLabel.textContent = `Pergunta ${currentStep + 1} de ${total}`;
  percentLabel.textContent = `${pct}%`;
  progressBar.setAttribute("aria-valuenow", String(pct));
  progressFill.style.width = `${pct}%`;

  quizQuestion.textContent = current.question;
  quizOptions.innerHTML = "";

  current.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option";
    btn.innerHTML = `<span class="quiz-option__icon" aria-hidden="true">${opt.icon}</span><span>${opt.label}</span>`;
    btn.addEventListener("click", () => handleSelect(opt.value));
    quizOptions.appendChild(btn);
  });

  prevBtn.hidden = currentStep === 0;
}

function handleSelect(value) {
  answers[currentStep] = value;

  if (currentStep < QUIZ_QUESTIONS.length - 1) {
    currentStep += 1;
    renderQuestion();
  } else {
    showLoadingAndResult();
  }
}

function showLoadingAndResult() {
  progressWrap.hidden = true;
  quizStage.hidden = true;
  quizLoading.hidden = false;

  setTimeout(() => {
    quizLoading.hidden = true;
    buildResult();
    quizResult.hidden = false;
  }, 950);
}

function buildResult() {
  const [carta, area, energia, elemento, desejo] = answers;
  const arcanaInfo = ARCANA_MAP[carta] || ARCANA_MAP.estrela;
  const areaInfo = AREA_TEXT[area] || AREA_TEXT.prosperidade;
  const alertText = ALERT_BY_ENERGY[energia] || ALERT_BY_ENERGY.confiante;

  const closingByWish = {
    conquista: "Antes do ano terminar, você vai celebrar uma conquista concreta que vai calar quem duvidou de você.",
    blindagem: "Depois desse livramento, sua energia fica blindada e ninguém mais vai atrasar o seu caminho.",
    uniao: "Quando você tirar do caminho quem não soma, o amor certo vai encontrar espaço para ficar.",
    virada: "Prepare-se: uma virada inesperada vai colocar você exatamente no lugar onde sempre mereceu estar."
  }[desejo] || "As cartas confirmam: o que parecia bloqueado vai se abrir com força total.";

  const elementNote = {
    fogo: "Sua força de ação vai acelerar tudo o que estava lento.",
    agua: "Sua sensibilidade vai captar qualquer falsidade antes mesmo de ela se aproximar.",
    ar: "Uma conversa reveladora vai trazer a clareza que faltava.",
    terra: "Seus pés no chão vão transformar intuição em resultado sólido."
  }[elemento] || "";

  resultTitle.textContent = arcanaInfo.title;
  resultStatement.textContent =
    `O que as cartas afirmam sobre o seu ano: ${areaInfo.focus}, uma verdade oculta vai vir à tona e revelar quem realmente é leal a você. ` +
    `${elementNote} Assim que esse corte acontecer, o seu caminho se abre para ${areaInfo.blessing}. ` +
    `${closingByWish}`;

  resultArcana.textContent = arcanaInfo.arcana;
  resultAlert.textContent = alertText;
  resultWindow.textContent = arcanaInfo.window;
  copyFeedback.textContent = "";

  try {
    localStorage.setItem("oraculo_resultado", JSON.stringify({
      title: arcanaInfo.title,
      arcana: arcanaInfo.arcana,
      alert: alertText,
      window: arcanaInfo.window
    }));
  } catch {
    // Ignora se localStorage estiver indisponível
  }
}

prevBtn.addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep -= 1;
    renderQuestion();
  }
});

copyBtn.addEventListener("click", async () => {
  const textToCopy = `${resultTitle.textContent}\n\n${resultStatement.textContent}\n\nAlerta: ${resultAlert.textContent}`;
  try {
    await navigator.clipboard.writeText(textToCopy);
    copyFeedback.textContent = "Revelação copiada com sucesso!";
  } catch {
    copyFeedback.textContent = "Selecione e copie o texto da sua revelação acima.";
  }
});

renderQuestion();
