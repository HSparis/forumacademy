document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("language-modal");
    const trigger = document.getElementById("lang-modal-trigger");
    const closeBtn = document.getElementById("lang-modal-close");
    const langOptions = document.querySelectorAll(".lang-option");
    const slides = document.querySelectorAll(".carousel-slide");

    let currentSlide = 0;
    const slideInterval = 4000; // Tempo de exibição de cada imagem (4000ms = 4 segundos)

    function nextSlide() {
        // Remove a classe ativa do slide atual
        slides[currentSlide].classList.remove("active");
        
        // Avança para o próximo slide (e volta para o 0 quando chegar ao fim)
        currentSlide = (currentSlide + 1) % slides.length;
        
        // Adiciona a classe ativa no novo slide
        slides[currentSlide].classList.add("active");
    }

    // Inicia o temporizador automático se houver slides na página
    if (slides.length > 0) {
        setInterval(nextSlide, slideInterval);
    }
    
    function aplicarIdioma(idioma) {
        const btnText = trigger.querySelector("span");
        
        //  Marca a opção correta no modal como ativa
        langOptions.forEach(opt => opt.classList.remove("active"));
        const opcaoAtiva = document.querySelector(`.lang-option[data-lang="${idioma}"]`);
        if (opcaoAtiva) {
            opcaoAtiva.classList.add("active");
            btnText.textContent = opcaoAtiva.textContent.trim().replace(/[\uD83C-\uDBFF][\uDC00-\uDFFF]\s*/, ""); 
        }

        // Varre a página inteira traduzindo os elements com data-i18n
        const elementosParaTraduzir = document.querySelectorAll("[data-i18n]");
        elementosParaTraduzir.forEach(el => {
            const chaveChave = el.getAttribute("data-i18n");
            // Verifica se a tradução existe naquele idioma antes de aplicar
            if (translations[idioma] && translations[idioma][chaveChave]) {
                // Usamos innerHTML para aceitar tags como <br> que estão no objeto de tradução
                el.innerHTML = translations[idioma][chaveChave];
            }
        });

        // Garante que o ano seja injetado toda vez que o idioma for aplicado ou alterado!
        const anoAtual = new Date().getFullYear(); // Retorna 2026
        const academicYearSpan = document.getElementById("current-academic-year");
        const enrollmentYearSpan = document.getElementById("current-enrollment-year");

        if (academicYearSpan) {
            academicYearSpan.textContent = anoAtual;
        }
        if (enrollmentYearSpan) {
            enrollmentYearSpan.textContent = anoAtual;
        }
    }

    const idiomaSalvo = localStorage.getItem("site_idioma");
    if (idiomaSalvo) {
        aplicarIdioma(idiomaSalvo);
    } else {
        aplicarIdioma("ja"); // Idioma padrão caso o usuário entre pela primeira vez
    }

    trigger.addEventListener("click", (e) => {
        e.preventDefault();
        modal.classList.add("active");
    });

    closeBtn.addEventListener("click", () => {
        modal.classList.remove("active");
    });

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("active");
        }
    });

    langOptions.forEach(option => {
        option.addEventListener("click", (e) => {
            e.preventDefault();
            const idiomaEscolhido = option.getAttribute("data-lang");

            localStorage.setItem("site_idioma", idiomaEscolhido);

            aplicarIdioma(idiomaEscolhido);

            modal.classList.remove("active");
        });
    });

    //  CONTROLE DO CARROSSEL DE DEPOIMENTOS
    const track = document.querySelector(".testimonials-track");
    const cards = document.querySelectorAll(".testimonial-card");
    const nextBtn = document.querySelector(".next-arrow");
    const prevBtn = document.querySelector(".prev-arrow");

    if (track && cards.length > 0 && nextBtn && prevBtn) {
        let testimonialIndex = 0;

        function updateSlider() {
            const cardsVisible = window.innerWidth > 992 ? 2 : 1;
            const maxIndex = cards.length - cardsVisible;

            if (testimonialIndex < 0) testimonialIndex = 0;
            if (testimonialIndex > maxIndex) testimonialIndex = maxIndex;

            const cardWidth = cards[0].getBoundingClientRect().width;
            const gap = 20; 
            const amountToMove = testimonialIndex * (cardWidth + gap);

            track.style.transform = `translateX(-${amountToMove}px)`;
        }

        nextBtn.addEventListener("click", () => {
            const cardsVisible = window.innerWidth > 992 ? 2 : 1;
            if (testimonialIndex < cards.length - cardsVisible) {
                testimonialIndex++;
                updateSlider();
            }
        });

        prevBtn.addEventListener("click", () => {
            if (testimonialIndex > 0) {
                testimonialIndex--;
                updateSlider();
            }
        });

        window.addEventListener("resize", updateSlider);
    }

    const aiTextEl = document.getElementById("ai-text");
    const aiBubble = document.querySelector(".ai-bubble");
    const avatarSmile = document.getElementById("avatar-smile");
    const avatarHappy = document.getElementById("avatar-happy");
    const avatarNice = document.getElementById("avatar-nice");

    // Lista de frases fofas em japonês incentivando o usuário
    const forumChanPhrases = [
        "こんにちは！日本の留学生活について気になることは何でも聞いてね！✨",
        "フォーラムで一緒にITのプロを目指そう！夢を叶える準備はできてる？🎓",
        "質問やわからないことがあれば、いつでも気軽に話しかけてね！💬",
        "東京から電車で1分！新潟での楽しいキャンパスライフが待ってるよ！🚄",
        "公式LINEに登録すると、入学願書やガイドブックがすぐにもらえるよ！⭐"
    ];

    let currentPhraseIndex = 0;
    let expressionInterval = null;

    // Função para mudar a expressão visual da mascote
    function setExpression(expression) {
        avatarSmile.classList.remove("active");
        avatarHappy.classList.remove("active");
        avatarNice.classList.remove("active");

        if (expression === "smile") avatarSmile.classList.add("active");
        if (expression === "happy") avatarHappy.classList.add("active");
        if (expression === "nice") avatarNice.classList.add("active");
    }

    // Simula a boca abrindo e fechando enquanto digita
    function startTalkingAnimation() {
        let toggle = false;
        expressionInterval = setInterval(() => {
            toggle = !toggle;
            setExpression(toggle ? "happy" : "smile");
        }, 230); // Velocidade da animação da boca mexendo
    }

    function stopTalkingAnimation() {
        clearInterval(expressionInterval);
        // Quando termina de falar, ela faz a pose de "Nice" (joinha) por orgulho
        setExpression("nice");
        
        // Depois de 4 segundos no joinha, ela volta a sorrir normal
        setTimeout(() => {
            setExpression("smile");
        }, 4000);
    }

    // Efeito Typewriter (Digitando letra por letra)
    function typeSentence(sentence) {
        aiBubble.classList.remove("visible");
        aiTextEl.textContent = "";
        
        // Pequeno delay para abrir o balão limpo
        setTimeout(() => {
            aiBubble.classList.add("visible");
            startTalkingAnimation();
            
            let i = 0;
            const typeInterval = setInterval(() => {
                if (i < sentence.length) {
                    aiTextEl.textContent += sentence.charAt(i);
                    i++;
                } else {
                    clearInterval(typeInterval);
                    stopTalkingAnimation();
                }
            }, 50); // Velocidade da digitação de cada letra
        }, 400);
    }

    // Ciclo para ficar mudando de frase a cada 15 segundos
    function startForumChanCycle() {
        // Fala a primeira frase após 2 segundos da página aberta
        setTimeout(() => {
            typeSentence(forumChanPhrases[currentPhraseIndex]);
            currentPhraseIndex = (currentPhraseIndex + 1) % forumChanPhrases.length;
        }, 2000);

        // Roda o loop contínuo
        setInterval(() => {
            typeSentence(forumChanPhrases[currentPhraseIndex]);
            currentPhraseIndex = (currentPhraseIndex + 1) % forumChanPhrases.length;
        }, 25000); // 25000ms = 25 segundos entre uma dica e outra
    }

    // Inicia a inteligência da mascote se os elementos existirem na tela
    if (aiTextEl && aiBubble) {
        startForumChanCycle();
        
        // Bônus: Se o usuário clicar na mascote, ela reage e troca de frase na hora!
        document.querySelector(".ai-avatar-box").addEventListener("click", () => {
            clearInterval(expressionInterval);
            typeSentence("いつでも応援してるよ！がんばろうね！👍✨");
        });
    }
});