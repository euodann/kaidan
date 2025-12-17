const botao = document.querySelector(".botao-menu");
const menuLateral = document.querySelector(".menu-hamburguer");
const background = document.querySelector(".background");

botao.addEventListener("click", () => {
  menuLateral.classList.toggle("ativo");
  botao.classList.toggle("ativo");
  background.classList.toggle("ativo");
});

background.addEventListener("click", () => {
  menuLateral.classList.toggle("ativo");
  botao.classList.toggle("ativo");
  background.classList.toggle("ativo");
});
