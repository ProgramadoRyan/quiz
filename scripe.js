const questions = [
    {
        image: "assets/ft1.jpeg",
        text: "Quando a gente começou a se falar?",
        options: ["15/09/25", "20/08/25", "23/11/25"],
        correct: 2   // 23/11/25
    },
    {
        image: "assets/ft2.jpeg",
        text: "Onde a gente se conheceu?",
        options: ["Na praia", "Tinder", "Instagram"],
        correct: 1   // Tinder
    },
    {
        image: "assets/ft3.jpeg",
        text: "Como se chama o Bodas de 1 mês de namoro?",
        options: ["Bodas do Beijo", "Bodas da Pena", "Bodas Milagre"],
        correct: 0   // Bodas do Beijo
    },
    {
        image: "assets/ft10.jpeg",
        text: "Onde a gente ia se casar? 💒",
        options: ["Na praia", "Na cachoeira", "Em uma cabana"],
        correct: 0   // Na praia
    },
    {
        image: "assets/ft5.jpeg",
        text: "Eu prefiro comida doce ou salgada?",
        options: ["Salgada", "Doce"],
        correct: 1   // Doce
    },
    {
        image: "assets/ft6.jpeg",
        text: "Eu prefiro frio ou calor?",
        options: ["Calor", "Frio"],
        correct: 1   // Frio
    },
    {
        image: "assets/ft7.jpeg",
        text: "Qual série eu sempre assisto?",
        options: ["The 100", "90 Dias para casar", "MasterChef"],
        correct: 1   // 90 Day Fiancé
    },
    {
        image: "assets/ft8.jpeg",
        text: "Qual foi o primeiro jogo que a gente jogou junto?",
        options: ["Jogo de palavras", "Uno", "Jogo da velha"],
        correct: 2   // Jogo da velha
    },
    {
        image: "assets/ft4.jpeg",
        text: "Há quanto tempo a gente se conhece?",
        options: ["4 meses", "2 meses e meio", "3 meses e alguns dias"],
        correct: 2   // 3 meses e alguns dias
    },
    {
        image: "assets/ft9.jpeg",
        text: "Se você escolhesse o destino da nossa lua de mel, onde seria? ✈️",
        options: [],
        correct: -1  // pergunta aberta
    }
];

/* ============================================================
   ESTADO DO QUIZ
============================================================ */
let currentIndex = 0;
let score = 0;
let openAnswer = "";
let answered = false; // evita clicar duas vezes

/* ============================================================
   CONTROLE DE TELAS
============================================================ */
function showScreen(id) {
    ["screen-landing", "screen-quiz", "screen-result"].forEach(s => {
        const el = document.getElementById(s);
        el.classList.add("hidden");
        // Resetar animação para tocar novamente
        el.style.animation = "none";
    });

    const target = document.getElementById(id);
    target.classList.remove("hidden");
    // Força reflow para reiniciar animação
    void target.offsetWidth;
    target.style.animation = "";
}

/* ============================================================
   INICIAR / REINICIAR
============================================================ */
function startQuiz() {
    currentIndex = 0;
    score = 0;
    openAnswer = "";
    answered = false;
    showScreen("screen-quiz");
    renderQuestion();
}

function restartQuiz() {
    startQuiz();
}

/* ============================================================
   RENDERIZAR PERGUNTA
============================================================ */
function renderQuestion() {
    answered = false;
    const q = questions[currentIndex];
    const total = questions.length;
    const qNum = currentIndex + 1;
    const isOpen = q.correct === -1;

    // Progresso
    document.getElementById("progress-label").textContent =
        `Pergunta ${qNum} de ${total}`;
    document.getElementById("progress-bar").style.width =
        `${(qNum / total) * 100}%`;

    // Texto da pergunta
    document.getElementById("question-text").textContent = q.text;

    // Imagem da pergunta
    const imgEl = document.getElementById("question-img");
    if (q.image) {
        imgEl.src = q.image;
        imgEl.alt = `Imagem da pergunta ${qNum}`;
        imgEl.parentElement.classList.remove("hidden");
    } else {
        imgEl.parentElement.classList.add("hidden");
    }

    // Alternar seções
    const optionsEl = document.getElementById("options-container");
    const openEl = document.getElementById("open-container");
    const inputEl = document.getElementById("open-input");

    if (isOpen) {
        optionsEl.classList.add("hidden");
        openEl.classList.remove("hidden");
        inputEl.value = "";
        setTimeout(() => inputEl.focus(), 200);
    } else {
        openEl.classList.add("hidden");
        optionsEl.classList.remove("hidden");
        // Criar botões de opções
        optionsEl.innerHTML = "";
        q.options.forEach((opt, idx) => {
            const btn = document.createElement("button");
            btn.className = "btn-option";
            btn.textContent = opt;
            btn.setAttribute("aria-label", opt);
            btn.onclick = () => selectAnswer(idx, btn);
            optionsEl.appendChild(btn);
        });
    }
}

/* ============================================================
   RESPONDER PERGUNTA DE MÚLTIPLA ESCOLHA
============================================================ */
function selectAnswer(chosenIdx, btn) {
    if (answered) return;
    answered = true;

    const q = questions[currentIndex];
    const allBtns = document.querySelectorAll(".btn-option");
    const isCorrect = chosenIdx === q.correct;

    // Desativar todos os botões
    allBtns.forEach(b => b.disabled = true);

    // Estilizar resposta correta e escolhida
    if (isCorrect) {
        btn.classList.add("correct");
        score++;
    } else {
        btn.classList.add("wrong");
        allBtns[q.correct].classList.add("correct"); // mostra a correta
    }

    // Avança após um tempo para o usuário ver o feedback
    setTimeout(() => {
        currentIndex++;
        if (currentIndex < questions.length) {
            renderQuestion();
        } else {
            showResult();
        }
    }, 900);
}

/* ============================================================
   ENVIAR PERGUNTA ABERTA
============================================================ */
function submitOpenAnswer() {
    const inputEl = document.getElementById("open-input");
    openAnswer = inputEl.value.trim();
    currentIndex++;
    showResult();
}

/* ============================================================
   TELA DE RESULTADO
============================================================ */
function showResult() {
    // Mostrar pontuação
    document.getElementById("score-number").textContent = score;

    // Mensagem romântica baseada na pontuação (de 9 perguntas)
    let msg = "";
    if (score >= 7) {
        msg = "Você me conhece mais do que imagina. Minha alma gêmea 💍💖";
    } else if (score >= 4) {
        msg = "Você me conhece bem, mas ainda tem segredos pra descobrir 😌";
    } else {
        msg = "Tá na hora de prestar mais atenção na sua namorada 😈💘";
    }
    document.getElementById("result-msg").textContent = msg;

    // Mostrar resposta aberta se existir
    const openDisplay = document.getElementById("open-answer-display");
    const openText = document.getElementById("open-answer-text");
    if (openAnswer) {
        openText.textContent = openAnswer;
        openDisplay.classList.remove("hidden");
    } else {
        openDisplay.classList.add("hidden");
    }

    showScreen("screen-result");
}

/* ============================================================
   COMPARTILHAR NO WHATSAPP
   Cria uma mensagem romântica com pontuação + lua de mel
   e abre o WhatsApp sem backend
============================================================ */
function openWhatsApp() {
    const PHONE = '5521967809153';
    let msg = `Oi amor! Fiz o quiz e acertei ${score} de 9 perguntas sobre você 💖`;
    if (openAnswer) {
        msg += `\n\nSe eu escolhesse o destino da nossa lua de mel, seria: ${openAnswer} ✈️`;
    }
    msg += '\n\nTe amo muito! 🌙';
    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
}

/* ============================================================
   CORAÇÕES FLUTUANTES — ANIMAÇÃO DE FUNDO
   Cria corações em posições aleatórias e faz subir
   Remove automaticamente após a animação
============================================================ */
(function () {
    const SYMBOLS = ['❤', '🩷', '💕', '💗', '♡'];
    const MIN_SIZE = 14;   // tamanho mínimo (px)
    const MAX_SIZE = 30;   // tamanho máximo (px)
    const MIN_DUR = 6;     // duração mínima (segundos)
    const MAX_DUR = 13;    // duração máxima (segundos)
    const INTERVAL = 820;  // intervalo entre corações (ms)

    function spawnHeart() {
        const el = document.createElement('span');
        el.classList.add('fheart');
        el.setAttribute('aria-hidden', 'true');
        el.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];

        const size = MIN_SIZE + Math.random() * (MAX_SIZE - MIN_SIZE);
        const dur = MIN_DUR + Math.random() * (MAX_DUR - MIN_DUR);
        const leftPct = Math.random() * 96;
        const opacity = 0.18 + Math.random() * 0.22;

        el.style.cssText = [
            `left:${leftPct}%`,
            `font-size:${size}px`,
            `animation-duration:${dur}s`,
            `--fh-opacity:${opacity}`,
        ].join(';');

        document.body.appendChild(el);
        el.addEventListener('animationend', () => el.remove(), { once: true });
    }

    setTimeout(() => {
        spawnHeart();
        setInterval(spawnHeart, INTERVAL);
    }, 600);
}
)
    ();