
// Abre e fecha o menu em celulares.
const menuBotao = document.getElementById("menuBotao");
const menu = document.getElementById("menu");

menuBotao.addEventListener("click", function () {
    menu.classList.toggle("aberto");
});

// Mostra informações da motocicleta.
const botoes = document.querySelectorAll(".botao-detalhes");

botoes.forEach(function (botao) {

    botao.addEventListener("click", function () {

        const modelo = botao.getAttribute("data-modelo");
        const preco = botao.getAttribute("data-preco");

        alert("Modelo: " + modelo + "\nPreço: " + preco);

    });

});
