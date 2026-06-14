/**
 * ARRAYS DE OBJETOS - ESTRUTURAÇÃO DE DADOS DOS COMPONENTES
 */
const CURIOSIDADES = [
    {
        titulo: "Alimentação do Brasil",
        conteudo: "Cerca de 70% dos alimentos frescos consumidos diariamente pelas famílias brasileiras são oriundos diretamente da agricultura familiar."
    },
    {
        titulo: "Prevenção por Drones",
        conteudo: "Drones equipados com câmeras multiespectrais conseguem identificar focos de doenças foliares dias antes de serem visíveis ao olho humano."
    },
    {
        titulo: "Solos Centenários",
        conteudo: "Práticas inteligentes de plantio direto e rotação de culturas conseguem preservar a integridade biológica e fertilidade do solo por séculos."
    },
    {
        titulo: "Energias Verdes",
        conteudo: "O agronegócio moderno é um dos setores que mais cresce na instalação de usinas fotovoltaicas e plantas funcionais de biogás no mundo."
    }
];

const QUIZ_PERGUNTAS = [
    {
        pergunta: "Qual setor produz a maior parte dos alimentos diários dos brasileiros?",
        opcoes: ["Grandes Monoculturas", "Agricultura Familiar", "Importados", "SaaS Agrícola"],
        correta: 1
    },
    {
        pergunta: "Como os drones auxiliam o produtor de forma sustentável?",
        opcoes: ["Espantando pássaros", "Substituindo tratores", "Identificando doenças precocemente", "Regando lavouras inteiras"],
        correta: 2
    },
    {
        pergunta: "O que caracteriza a agricultura de precisão?",
        opcoes: ["Uso indiscriminado de água", "Tecnologia para aplicar recursos no local correto", "Uso exclusivo de tração animal", "Plantação sem critérios"],
        correta: 1
    },
    {
        pergunta: "Qual o principal objetivo do controle biológico?",
        opcoes: ["Utilizar defensivos químicos fortes", "Eliminar toda a fauna local", "Usar inimigos naturais para controle de pragas", "Aumentar a área desmatada"],
        correta: 2
    },
    {
        pergunta: "Qual das práticas abaixo ajuda a conservar rios e nascentes?",
        opcoes: ["Queimadas controladas", "Preservação das matas ciliares", "Remoção de barreira de pedras", "Compactação mecânica do solo"],
        correta: 1
    }
];

const GALERIA_IMAGENS = [
    { url: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=500&q=80", alt: "Agricultura Familiar colheita manual sustentável" },
    { url: "https://images.unsplash.com/photo-1563514223741-23b4f1790957?auto=format&fit=crop&w=500&q=80", alt: "Tecnologia de drones voando sobre lavoura" },
    { url: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=500&q=80", alt: "Irrigação de precisão por gotejamento" },
    { url: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=500&q=80", alt: "Painéis de energia solar em fazenda sustentável" },
    { url: "https://images.unsplash.com/photo-1592982537447-7440771109a3?auto=format&fit=crop&w=500&q=80", alt: "Jovem agrônoma analisando plantas digitais" }
];

/**
 * ESTADO GLOBAL DO SISTEMA DE CONTROLE DA LANDING PAGE
 */
let currentQuestionIndex = 0;
let quizScore = 0;
let currentFontSize = 16;

/**
 * INICIALIZAÇÃO DE COMPONENTES E EVENTOS PRINCIPAIS
 */
document.addEventListener("DOMContentLoaded", () => {
    renderCuriosidades();
    renderQuiz();
    renderGaleria();
    setupAccessibility();
    setupNavigation();
    setupScrollAnimations();
});

/**
 * COMPONENTE: RENDEREZAÇÃO DAS CURIOSIDADES (ESTRUTURA ACORDEÃO)
 */
function renderCuriosidades() {
    const container = document.getElementById("curiosidades-container");
    if (!container) return;
    
    container.innerHTML = CURIOSIDADES.map((item, index) => `
        <div class="curio-card" onclick="toggleCuriosidade(${index})" aria-expanded="false" role="button" tabindex="0">
            <div class="curio-header">
                <h3>${item.titulo}</h3>
                <i class="fa-solid fa-chevron-down" id="icon-curio-${index}"></i>
            </div>
            <div class="curio-body hidden" id="body-curio-${index}">
                <p>${item.conteudo}</p>
            </div>
        </div>
    `).join('');
}

function toggleCuriosidade(index) {
    const body = document.getElementById(`body-curio-${index}`);
    const icon = document.getElementById(`icon-curio-${index}`);
    const card = body.parentElement;
    
    if (body.classList.contains("hidden")) {
        body.classList.remove("hidden");
        icon.style.transform = "rotate(180deg)";
        card.setAttribute("aria-expanded", "true");
    } else {
        body.classList.add("hidden");
        icon.style.transform = "rotate(0deg)";
        card.setAttribute("aria-expanded", "false");
    }
}

/**
 * COMPONENTE: SISTEMA INTERATIVO DO QUIZ DE CONHECIMENTOS
 */
function renderQuiz() {
    const quizBody = document.getElementById("quiz-body");
    if (!quizBody) return;

    if (currentQuestionIndex < QUIZ_PERGUNTAS.length) {
        const q = QUIZ_PERGUNTAS[currentQuestionIndex];
        quizBody.innerHTML = `
            <h3>Pergunta ${currentQuestionIndex + 1} de ${QUIZ_PERGUNTAS.length}</h3>
            <p style="margin-top:10px; font-weight:700; font-size:18px;">${q.pergunta}</p>
            <div class="quiz-options">
                ${q.opcoes.map((opcao, idx) => `
                    <button class="quiz-btn" onclick="checkAnswer(${idx})">${opcao}</button>
                `).join('')}
            </div>
        `;
    } else {
        showQuizResults();
    }
}

function checkAnswer(selectedIdx) {
    if (selectedIdx === QUIZ_PERGUNTAS[currentQuestionIndex].correta) {
        quizScore++;
    }
    currentQuestionIndex++;
    renderQuiz();
}

function showQuizResults() {
    const quizBody = document.getElementById("quiz-body");
    const quizResult = document.getElementById("quiz-result");
    quizBody.classList.add("hidden");
    quizResult.classList.remove("hidden");

    let msg = "";
    if (quizScore === 5) msg = "Sensacional! Você é um mestre do Agro Forte e Sustentável! 🌱";
    else if (quizScore >= 3) msg = "Muito bom! Você entende a importância da tecnologia aliada ao campo. 🚜";
    else msg = "Continue estudando! O futuro do campo depende do conhecimento de todos nós. 📚";

    quizResult.innerHTML = `
        <h3>Quiz Concluído!</h3>
        <p style="font-size:24px; font-weight:800; margin: 15px 0; color:var(--primary);">${quizScore} / ${QUIZ_PERGUNTAS.length} Acertos</p>
        <p style="margin-bottom:20px;">${msg}</p>
        <button class="btn-primary" onclick="restartQuiz()">Tentar Novamente</button>
    `;
}

function restartQuiz() {
    currentQuestionIndex = 0;
    quizScore = 0;
    document.getElementById("quiz-result").classList.add("hidden");
    document.getElementById("quiz-body").classList.remove("hidden");
    renderQuiz();
}

/**
 * COMPONENTE: RENDEREZAÇÃO DA GALERIA E ENGENHARIA DE LIGHTBOX
 */
function renderGaleria() {
    const container = document.getElementById("gallery-container");
    if (!container) return;

    container.innerHTML = GALERIA_IMAGENS.map(img => `
        <div class="gallery-item" onclick="openLightbox('${img.url}', '${img.alt}')">
            <img src="${img.url}" alt="${img.alt}" loading="lazy">
        </div>
    `).join('');

    // Eventos lightbox fechar
    const lightbox = document.getElementById("lightbox");
    lightbox.addEventListener("click", () => lightbox.setAttribute("aria-hidden", "true"));
}

function openLightbox(url, alt) {
    const lightbox = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    img.src = url;
    img.alt = alt;
    lightbox.setAttribute("aria-hidden", "false");
}

/**
 * ACESSIBILIDADE: GERENCIADOR DE TAMANHO DE FONTE E ALTO CONTRASTE
 */
function setupAccessibility() {
    const btnContrast = document.getElementById("btn-contrast");
    const btnIncrease = document.getElementById("btn-font-increase");
    const btnDecrease = document.getElementById("btn-font-decrease");

    btnContrast.addEventListener("click", () => {
        document.body.classList.toggle("high-contrast");
        const icon = btnContrast.querySelector(".to-contrast-icon");
        if(document.body.classList.contains("high-contrast")) {
            icon.className = "fa-solid to-contrast-icon fa-sun";
        } else {
            icon.className = "fa-solid to-contrast-icon fa-moon";
        }
    });

    btnIncrease.addEventListener("click", () => {
        if (currentFontSize < 24) {
            currentFontSize += 2;
            document.documentElement.style.setProperty('--base-font-size', `${currentFontSize}px`);
        }
    });

    btnDecrease.addEventListener("click", () => {
        if (currentFontSize > 12) {
            currentFontSize -= 2;
            document.documentElement.style.setProperty('--base-font-size', `${currentFontSize}px`);
        }
    });
}

/**
 * NAVEGAÇÃO COMPORTAMENTAL (NAVBAR E BACK-TO-TOP)
 */
function setupNavigation() {
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const backToTop = document.getElementById("btn-back-to-top");

    menuToggle.addEventListener("click", () => navMenu.classList.toggle("open"));
    
    document.querySelectorAll(".nav-menu a").forEach(link => {
        link.addEventListener("click", () => navMenu.classList.remove("open"));
    });

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/**
 * ENGENHARIA DE RENDER: DETECÇÃO DE ROLAGEM SUAVE (SCROLL REVEAL)
 */
function setupScrollAnimations() {
    const reveals = document.querySelectorAll(".scroll-reveal");
    
    const revealOnScroll = () => {
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 100;
            
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // Gatilho inicial de segurança
}