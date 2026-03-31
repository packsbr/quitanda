/* ============================================================
   QUITANDA CASEIRA DA VOVÓ — JavaScript Principal
   Edite aqui: contador, animações, FAQ, etc.
   ============================================================ */

/* ---------- CONFIGURAÇÕES — edite aqui ---------- */
const CONFIG = {
  // URL do botão de compra — troque se mudar o link de pagamento
  linkCompra: "https://pay.wiapy.com/69cc5c4a8725c40a09f1ae8b",

  // Duração inicial do contador de urgência (em segundos)
  // 11 horas, 23 min, 47 seg = 40.927 segundos
  contagemInicial: 11 * 3600 + 23 * 60 + 47,
};

/* ---------- CONTADOR DE URGÊNCIA ---------- */
(function iniciarContador() {
  const el = document.getElementById("contador");
  if (!el) return;

  // Salva o tempo restante no localStorage para não reiniciar ao recarregar
  const chave = "quitanda_contador";
  const salvo = localStorage.getItem(chave);
  let tempoRestante;

  if (salvo) {
    const { valor, timestamp } = JSON.parse(salvo);
    const passado = Math.floor((Date.now() - timestamp) / 1000);
    tempoRestante = Math.max(0, valor - passado);
  } else {
    tempoRestante = CONFIG.contagemInicial;
  }

  function formatar(s) {
    const h = String(Math.floor(s / 3600)).padStart(2, "0");
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const seg = String(s % 60).padStart(2, "0");
    return `${h}:${m}:${seg}`;
  }

  function salvar() {
    localStorage.setItem(chave, JSON.stringify({
      valor: tempoRestante,
      timestamp: Date.now(),
    }));
  }

  el.textContent = formatar(tempoRestante);

  const intervalo = setInterval(() => {
    if (tempoRestante <= 0) {
      clearInterval(intervalo);
      el.textContent = "00:00:00";
      return;
    }
    tempoRestante--;
    el.textContent = formatar(tempoRestante);
    salvar();
  }, 1000);
})();

/* ---------- BOTÕES DE COMPRA ---------- */
(function configurarBotoes() {
  document.querySelectorAll(".btn-compra").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      window.open(CONFIG.linkCompra, "_blank", "noopener,noreferrer");
    });
  });
})();

/* ---------- ANIMAÇÃO DE ENTRADA (scroll) ---------- */
(function iniciarAnimacoes() {
  const elementos = document.querySelectorAll(".fade-in");
  if (!elementos.length) return;

  const observer = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada, idx) => {
        if (entrada.isIntersecting) {
          const delay = entrada.target.dataset.delay || 0;
          setTimeout(() => {
            entrada.target.classList.add("visivel");
          }, Number(delay));
          observer.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elementos.forEach((el) => observer.observe(el));
})();

/* ---------- ACCORDION DO FAQ ---------- */
(function iniciarFaq() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-pergunta");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const estaAberto = item.classList.contains("aberto");

      // Fecha todos os outros
      document.querySelectorAll(".faq-item.aberto").forEach((outro) => {
        outro.classList.remove("aberto");
      });

      // Abre este se estava fechado
      if (!estaAberto) {
        item.classList.add("aberto");
      }
    });
  });
})();
