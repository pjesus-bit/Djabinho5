

const menuBotao = document.getElementById("menuBotao");
const menu = document.getElementById("menu");

menuBotao.addEventListener("click", function () {
    menu.classList.toggle("aberto");
});


const botoes = document.querySelectorAll(".botao-detalhes");

botoes.forEach(function (botao) {

    botao.addEventListener("click", function () {

        const modelo = botao.getAttribute("data-modelo");
        const preco = botao.getAttribute("data-preco");

        alert("Modelo: " + modelo + "\nPreço: " + preco);

    });

});
