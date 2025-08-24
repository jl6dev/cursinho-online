/* script.js — compartilhado por todas as páginas */

/* ---------- Tema claro/escuro ---------- */
const toggle = document.querySelector(".theme-toggle");
if (toggle) {
  // preserva preferência simples via data-theme no body
  const saved = localStorage.getItem('profDenisTheme');
  if (saved === 'light') document.body.dataset.theme = 'light';
  toggle.addEventListener("click", () => {
    if (document.body.dataset.theme === "light") {
      document.body.dataset.theme = "";
      localStorage.removeItem('profDenisTheme');
    } else {
      document.body.dataset.theme = "light";
      localStorage.setItem('profDenisTheme','light');
    }
  });
}

/* ---------- Contador para ENEM (se existir elemento #contador) ---------- */
function contadorEnem() {
  const el = document.getElementById("contador");
  if (!el) return; // não faz nada se não existe na página

  // Data exemplo: 2 de novembro de 2025 às 08:00
  const dataEnem = new Date("2025-11-02T08:00:00");
  const agora = new Date();
  const diff = dataEnem - agora;

  if (diff <= 0) {
    el.innerText = "Hoje é o grande dia do ENEM! Boa sorte do Professor Dênis 🍀📘";
    return;
  }

  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diff / (1000 * 60)) % 60);
  const segundos = Math.floor((diff / 1000) % 60);

  el.innerText = `${dias}d ${horas}h ${minutos}m ${segundos}s`;
}
setInterval(contadorEnem, 1000);
contadorEnem();

/* ---------- Quiz simples (botões .quiz) ---------- */
document.querySelectorAll(".quiz").forEach(btn => {
  btn.addEventListener("click", () => {
    const resposta = document.getElementById("resposta");
    if (resposta) resposta.classList.toggle("hidden");
  });
});

/* ---------- Simulados: botões com classe .sim-btn mostram data-answer ---------- */
document.querySelectorAll(".sim-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const ans = e.currentTarget.getAttribute("data-answer") || "Resposta não disponível";
    // cria/mostra resposta temporária ao lado
    let p = e.currentTarget.nextElementSibling;
    if (!p || p.classList.contains('sim-answer') === false) {
      p = document.createElement('p');
      p.classList.add('sim-answer');
      p.style.marginTop = '.4rem';
      e.currentTarget.insertAdjacentElement('afterend', p);
    }
    p.innerText = ans;
  });
});

/* ---------- Calculadora Bhaskara (index.html) ---------- */
function calcularBhaskara() {
  const res = document.getElementById("resultadoBhaskara");
  const aEl = document.getElementById("a");
  const bEl = document.getElementById("b");
  const cEl = document.getElementById("c");
  if (!res || !aEl || !bEl || !cEl) return;

  const a = parseFloat(aEl.value);
  const b = parseFloat(bEl.value);
  const c = parseFloat(cEl.value);

  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    res.innerText = "Por favor, preencha a, b e c.";
    return;
  }
  if (a === 0) {
    res.innerText = "Valor de 'a' não pode ser zero.";
    return;
  }

  const delta = b*b - 4*a*c;
  if (delta < 0) {
    res.innerText = `Δ = ${delta}. Não há raízes reais.`;
  } else if (delta === 0) {
    const x = (-b) / (2*a);
    res.innerText = `Δ = ${delta}. Raiz única: x = ${x.toFixed(4)}`;
  } else {
    const x1 = (-b + Math.sqrt(delta)) / (2*a);
    const x2 = (-b - Math.sqrt(delta)) / (2*a);
    res.innerText = `Δ = ${delta}. x₁ = ${x1.toFixed(4)}, x₂ = ${x2.toFixed(4)}`;
  }
}
/* vincula botão se existir */
const btnBh = document.getElementById("btnBhaskara");
if (btnBh) btnBh.addEventListener("click", calcularBhaskara);

/* ---------- Calculadora MRU e mini animação ---------- */
function calcularMRU() {
  const res = document.getElementById("resultadoMRU");
  const s0El = document.getElementById("s0");
  const vEl = document.getElementById("v");
  const tEl = document.getElementById("t");
  if (!res || !s0El || !vEl || !tEl) return;

  const s0 = parseFloat(s0El.value);
  const v = parseFloat(vEl.value);
  const t = parseFloat(tEl.value);

  if (isNaN(s0) || isNaN(v) || isNaN(t)) {
    res.innerText = "Por favor, insira valores válidos.";
    return;
  }

  const s = s0 + v * t;
  res.innerText = `Posição final (S) = ${s}`;

  // animação simples (movimenta dot proporcionalmente)
  const dot = document.getElementById("dot");
  const track = dot && dot.parentElement;
  if (dot && track) {
    const trackWidth = track.clientWidth;
    // definimos uma posição relativa entre min e max
    // assume s0 e s em intervalo -100..1000 para escala; ajusta para visual
    const min = Math.min(s0, s, 0);
    const max = Math.max(s0, s, 10);
    const norm = (s - min) / (max - min || 1); // 0..1
    const pos = Math.max(6, Math.min(trackWidth - 6, norm * trackWidth));
    dot.style.left = pos + "px";
  }
}
const btnMru = document.getElementById("btnMRU");
if (btnMru) btnMru.addEventListener("click", calcularMRU);

/* ---------- Segurança: evita erros em páginas sem certos elementos ---------- */
/* (funções já checam existência dos elementos) */

/* ---------- Mensagem de boas-vindas no console ---------- */
console.log("Cursinho on-line do Professor Dênis — script carregado. Boa sorte nos estudos!");

// Exponha funções globais que são chamadas por onclicks antigos (fallback)
window.calcularBhaskara = calcularBhaskara;
window.calcularMRU = calcularMRU;