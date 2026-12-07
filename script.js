// Menu mobile
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
function fecharMenu() {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = "Menu";
}
toggle.addEventListener("click", () => {
  const aberto = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(aberto));
  toggle.textContent = aberto ? "Fechar" : "Menu";
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", fecharMenu));

// Ano no rodapé
document.getElementById("year").textContent = new Date().getFullYear();

// Fotos ainda não adicionadas: mostra um espaço reservado em vez de imagem quebrada
document.querySelectorAll(".photo img").forEach(img => {
  const marcar = () => img.parentElement.classList.add("vazia");
  if (img.complete && img.naturalWidth === 0) marcar();
  img.addEventListener("error", marcar);
});

// Copiar chave Pix e Pix copia e cola
const status = document.getElementById("copy-status");
async function copiar(texto, msg) {
  try {
    await navigator.clipboard.writeText(texto);
  } catch (e) {
    const t = document.createElement("textarea");
    t.value = texto; document.body.appendChild(t); t.select();
    document.execCommand("copy"); t.remove();
  }
  status.textContent = msg;
  setTimeout(() => (status.textContent = ""), 3500);
}
document.getElementById("copy-key").addEventListener("click", e =>
  copiar(e.currentTarget.dataset.copy, "Chave Pix copiada. Obrigado pela generosidade!"));
document.getElementById("copy-code").addEventListener("click", async () => {
  try {
    const r = await fetch("assets/pix-copia-e-cola.txt");
    copiar((await r.text()).trim(), "Código Pix copia e cola copiado!");
  } catch (e) {
    copiar("45947374000157", "Chave Pix copiada (CNPJ).");
  }
});
