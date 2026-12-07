// ===== AJUSTES (edite aqui) =====
const DRAW_TIME  = 3000;          // tempo do contorno (ms) = 3 s
const FILL_DELAY = 100;           // espera após o contorno antes de preencher (ms)
const EASING     = "ease-in-out"; // easing do contorno: linear, ease, ease-in, ease-out...
const FILL_COLOR = "url(#acarGradient)";

// ===== ELEMENTO =====
const path = document.getElementById("acar_path");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// A animação toca uma vez por página em cada sessão do navegador
// (quem volta à mesma página já vê o título pronto).
const CHAVE = "acarAnim:" + location.pathname;
let jaVista = false;
try { jaVista = sessionStorage.getItem(CHAVE) === "1"; } catch (e) {}

// ===== ESTADO FINAL (sem animação) =====
function mostrarFinal(len) {
  path.style.transition = "none";
  path.style.strokeDasharray = len + " " + len;
  path.style.strokeDashoffset = 0;
  path.style.strokeOpacity = "1";
  path.style.fill = FILL_COLOR;
  path.style.fillOpacity = "1";
}

// ===== ANIMAÇÃO (roda sozinha ao abrir a página) =====
function play() {
  if (!path) return;

  const len = path.getTotalLength();   // comprimento total do traço

  // Movimento reduzido ou página já vista nesta sessão: mostra pronto
  if (reduceMotion || jaVista) {
    mostrarFinal(len);
    return;
  }

  try { sessionStorage.setItem(CHAVE, "1"); } catch (e) {}

  path.style.strokeDasharray = len + " " + len;
  path.style.fill = FILL_COLOR;
  path.style.fillOpacity = "0";
  path.style.strokeDashoffset = len;   // contorno invisível
  path.style.strokeOpacity = "1";

  // 1) desenha o contorno
  const anim = path.animate(
    [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
    { duration: DRAW_TIME, easing: EASING, fill: "forwards" }
  );

  // 2) revela o preenchimento após o contorno
  anim.onfinish = () => {
    setTimeout(() => { path.style.fillOpacity = "1"; }, FILL_DELAY);
  };
}

play();
