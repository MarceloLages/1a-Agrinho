// MENU MOBILE

const botaoMenu = document.getElementById("menu-mobile");
const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", () => {
  menu.classList.toggle("show");
});


// ANIMAÇÃO AO ROLAR A PÁGINA

const elementos = document.querySelectorAll(".reveal");

function revelar() {

  elementos.forEach(elemento => {

    const alturaJanela = window.innerHeight;

    const topoElemento =
      elemento.getBoundingClientRect().top;

    if (topoElemento < alturaJanela - 100) {
      elemento.classList.add("active");
    }

  });

}

window.addEventListener("scroll", revelar);
revelar();


// BOTÃO INTERATIVO

const mensagens = [
  "🌱 Pequenas atitudes geram grandes transformações.",
  "🌳 Preservar hoje é garantir o amanhã.",
  "💧 A água é um recurso precioso. Use com consciência.",
  "♻️ Sustentabilidade é responsabilidade de todos.",
  "🌾 Agricultura sustentável alimenta o mundo e protege o planeta."
];

const botaoMensagem =
document.getElementById("btnMensagem");

const mensagem =
document.getElementById("mensagem");

botaoMensagem.addEventListener("click", () => {

  const indice =
  Math.floor(Math.random() * mensagens.length);

  mensagem.textContent = mensagens[indice];

});