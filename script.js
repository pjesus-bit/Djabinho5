
const pastaImagens = "https://www.motosmart.com.br/imagens/catalogos/";

const motos = [

    {
        id: "copa",
        nome: "Copa",
        categoria: "urbana",
        descricao: "Compacta e prática para os trajetos urbanos.",
        preco: "R$ 6.990,00",
        caracteristicas: [
            "Motor elétrico",
            "Autonomia de 60 a 80 km",
            "Recarga de 6 a 8 horas"
        ],
        cores: [
            { nome: "Original", hex: "#222222", imagem: "urban/copa.jpg" }
        ]
    },

    {
        id: "berrini",
        nome: "Berrini",
        categoria: "urbana",
        descricao: "Design moderno para os grandes centros urbanos.",
        preco: "R$ 7.490,00",
        caracteristicas: [
            "Motor elétrico",
            "Autonomia de 70 a 90 km",
            "Recarga de 6 a 8 horas"
        ],
        cores: [
            { nome: "Original", hex: "#222222", imagem: "urban/berrini.jpg" }
        ]
    },

    {
        id: "jurere",
        nome: "Jurerê",
        categoria: "urbana",
        descricao: "Modelo robusto com cesto frontal.",
        preco: "R$ 7.890,00",
        caracteristicas: [
            "Motor elétrico",
            "Autonomia de 60 a 80 km",
            "Recarga de 6 a 8 horas",
            "Cesto frontal"
        ],
        cores: [
            { nome: "Original", hex: "#222222", imagem: "urban/jurere.jpg" }
        ]
    },

    {
        id: "leblon",
        nome: "Leblon",
        categoria: "urbana",
        descricao: "Modelo confortável para circular pela cidade.",
        preco: "R$ 8.190,00",
        caracteristicas: [
            "Motor elétrico",
            "Autonomia de 70 a 90 km",
            "Recarga de 6 a 8 horas"
        ],
        cores: [
            { nome: "Original", hex: "#222222", imagem: "urban/leblon.jpg" }
        ]
    },

    {
        id: "savassi",
        nome: "Savassi",
        categoria: "urbana",
        descricao: "Pneus largos e estrutura para maior estabilidade.",
        preco: "R$ 8.490,00",
        caracteristicas: [
            "Motor elétrico",
            "Autonomia de 60 a 80 km",
            "Recarga de 6 a 8 horas",
            "Pneus largos"
        ],
        cores: [
            { nome: "Original", hex: "#222222", imagem: "urban/savassi.jpg" }
        ]
    },

    {
        id: "countries",
        nome: "Countries",
        categoria: "custom",
        descricao: "Modelo estilo chopper com diferentes opções de bandeiras.",
        preco: "R$ 9.990,00",
        caracteristicas: [
            "Motor de 1000 W",
            "Bateria de lítio",
            "Autonomia de até 60 km",
            "Freio a disco hidráulico",
            "Pneu largo"
        ],
        cores: [
            { nome: "Brasil", hex: "#179b3f", imagem: "countries/brasil.jpg" },
            { nome: "Estados Unidos", hex: "#b22234", imagem: "countries/eua.jpg" },
            { nome: "Austrália", hex: "#00247d", imagem: "countries/autralia.jpg" },
            { nome: "África do Sul", hex: "#007a4d", imagem: "countries/africa-do-sul.jpg" },
            { nome: "Suíça", hex: "#d52b1e", imagem: "countries/suica.jpg" }
        ]
    },

    {
        id: "frankfurt",
        nome: "Frankfurt",
        categoria: "urbana",
        descricao: "Modelo urbano com bagageiro e bateria removível.",
        preco: "R$ 9.490,00",
        caracteristicas: [
            "Motor de 1000 W",
            "Bateria de lítio removível",
            "Autonomia de até 60 km",
            "Freio a disco hidráulico"
        ],
        cores: [
            { nome: "Preta e amarela", hex: "#eabf35", imagem: "frankfurt/frankfurt.jpg" },
            { nome: "Preta e vermelha", hex: "#d93b3b", imagem: "frankfurt/scooter-eletrica-preta-em-luz-neon-cyan.jpg" },
            { nome: "Branca e vermelha", hex: "#eeeeee", imagem: "frankfurt/frankfurt3.jpg" },
            { nome: "Branca e amarela", hex: "#f2c14e", imagem: "frankfurt/frankfurt4.jpg" }
        ]
    },

    {
        id: "skye",
        nome: "Skye",
        categoria: "scooter",
        descricao: "Scooter elétrica com cesto frontal.",
        preco: "R$ 7.290,00",
        caracteristicas: [
            "Motor de 800 W",
            "Bateria removível",
            "Autonomia de até 35 km",
            "Freio a disco"
        ],
        cores: [
            { nome: "Azul", hex: "#2f5fd0", imagem: "skye/skye.jpg" },
            { nome: "Ciano", hex: "#35c9d6", imagem: "skye/skye-2.jpg" },
            { nome: "Roxa", hex: "#8b4fd0", imagem: "skye/skye3.jpg" },
            { nome: "Preta", hex: "#292929", imagem: "skye/skye4.jpg" }
        ]
    },

    {
        id: "uk",
        nome: "UK",
        categoria: "scooter",
        descricao: "Maxi-scooter elétrica com design esportivo.",
        preco: "R$ 10.490,00",
        caracteristicas: [
            "Motor de 1000 W",
            "Bateria removível",
            "Autonomia de até 60 km",
            "Freio a disco"
        ],
        cores: [
            { nome: "Vermelha", hex: "#d0342c", imagem: "uk/uk-1.jpg" },
            { nome: "Branca", hex: "#e8e8e8", imagem: "uk/uk2.jpg" },
            { nome: "Preta", hex: "#292929", imagem: "uk/uk3.jpg" },
            { nome: "Verde-água", hex: "#3fd8c0", imagem: "uk/uk4.jpg" },
            { nome: "Prata", hex: "#c9ced6", imagem: "uk/uk5.jpg" },
            { nome: "Azul", hex: "#3b8fd4", imagem: "uk/uk6.jpg" }
        ]
    }

];

const listaMotos = document.getElementById("listaMotos");
const paginaCatalogo = document.getElementById("paginaCatalogo");
const paginaDetalhes = document.getElementById("paginaDetalhes");
const conteudoDetalhe = document.getElementById("conteudoDetalhe");

function caminhoArquivo() {
    return window.location.href.split(/[?#]/)[0];
}

function mostrarMotos(categoria = "todos") {

    listaMotos.innerHTML = "";

    const motosFiltradas = motos.filter(function (moto) {
        return categoria === "todos" || moto.categoria === categoria;
    });

    motosFiltradas.forEach(function (moto) {

        const corInicial = moto.cores[0];

        const cartao = document.createElement("article");
        cartao.className = "cartao-moto";

        let botoesCores = "";

        moto.cores.forEach(function (cor, indice) {

            botoesCores += `
                <button
                    class="amostra-cor ${indice === 0 ? "selecionada" : ""}"
                    data-modelo="${moto.id}"
                    data-cor="${indice}"
                    title="${cor.nome}"
                    aria-label="${cor.nome}"
                    type="button">
                    <span></span>
                </button>
            `;

        });

        cartao.innerHTML = `
            <img
                class="foto-moto"
                src="${pastaImagens + corInicial.imagem}"
                alt="${moto.nome}">

            <div class="cartao-conteudo">

                <span class="categoria">
                    ${moto.categoria.toUpperCase()}
                </span>

                <h3>${moto.nome}</h3>

                <p>${moto.descricao}</p>

                <strong class="preco">${moto.preco}</strong>

                <span class="texto-cor">Escolha a cor:</span>

                <div class="cores-opcoes">
                    ${botoesCores}
                    <span class="nome-cor">${corInicial.nome}</span>
                </div>

                <a
                    href="?moto=${moto.id}&cor=0"
                    class="botao-detalhes">
                    Ver detalhes
                </a>

            </div>
        `;

        listaMotos.appendChild(cartao);

        cartao.querySelectorAll(".amostra-cor").forEach(function (botao, indice) {
            botao.querySelector("span").style.backgroundColor =
                moto.cores[indice].hex;
        });

    });

}

document.addEventListener("click", function (evento) {

    const botaoCor = evento.target.closest(".amostra-cor");

    if (!botaoCor) {
        return;
    }

    const idModelo = botaoCor.dataset.modelo;
    const indiceCor = Number(botaoCor.dataset.cor);

    const moto = motos.find(function (item) {
        return item.id === idModelo;
    });

    if (!moto || !moto.cores[indiceCor]) {
        return;
    }

    const cor = moto.cores[indiceCor];
    const cartao = botaoCor.closest(".cartao-moto");

    if (cartao) {

        cartao.querySelector(".foto-moto").src =
            pastaImagens + cor.imagem;

        cartao.querySelector(".nome-cor").textContent =
            cor.nome;

        cartao.querySelectorAll(".amostra-cor").forEach(function (botao) {
            botao.classList.remove("selecionada");
        });

        botaoCor.classList.add("selecionada");

        cartao.querySelector(".botao-detalhes").href =
            "?moto=" + idModelo + "&cor=" + indiceCor;

    }

    if (botaoCor.closest(".detalhe-cores")) {
        mostrarDetalhes(idModelo, indiceCor);
    }

});

const filtros = document.querySelectorAll(".filtro");

filtros.forEach(function (botao) {

    botao.addEventListener("click", function () {

        filtros.forEach(function (item) {
            item.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        mostrarMotos(botao.dataset.filtro);

    });

});

function mostrarDetalhes(id, indiceCor = 0) {

    const moto = motos.find(function (item) {
        return item.id === id;
    });

    if (!moto) {

        conteudoDetalhe.innerHTML = `
            <h2>Motocicleta não encontrada.</h2>
            <a href="#motos" class="botao">Voltar ao catálogo</a>
        `;

    } else {

        if (indiceCor < 0 || indiceCor >= moto.cores.length) {
            indiceCor = 0;
        }

        const corAtual = moto.cores[indiceCor];

        let botoesCores = "";

        moto.cores.forEach(function (cor, indice) {

            botoesCores += `
                <button
                    class="amostra-cor ${indice === indiceCor ? "selecionada" : ""}"
                    data-modelo="${moto.id}"
                    data-cor="${indice}"
                    title="${cor.nome}"
                    aria-label="${cor.nome}"
                    type="button">
                    <span></span>
                </button>
            `;

        });

        let caracteristicas = "";

        moto.caracteristicas.forEach(function (item) {
            caracteristicas += `<li>${item}</li>`;
        });

        conteudoDetalhe.innerHTML = `

            <div class="detalhe-grid">

                <div>
                    <img
                        class="detalhe-imagem"
                        src="${pastaImagens + corAtual.imagem}"
                        alt="${moto.nome}">
                </div>

                <div class="detalhe-info">

                    <span class="subtitulo">
                        ${moto.categoria.toUpperCase()}
                    </span>

                    <h1>${moto.nome}</h1>

                    <p>${moto.descricao}</p>

                    <strong class="detalhe-preco">
                        ${moto.preco}
                    </strong>

                    <h3>Escolha a cor</h3>

                    <div class="cores-opcoes detalhe-cores">
                        ${botoesCores}
                        <span class="nome-cor">${corAtual.nome}</span>
                    </div>

                    <h3>Características</h3>

                    <ul class="lista-caracteristicas">
                        ${caracteristicas}
                    </ul>

                    <a href="#contato" class="botao">
                        Entrar em contato
                    </a>

                </div>

            </div>
        `;

        conteudoDetalhe.querySelectorAll(".amostra-cor").forEach(function (botao) {

            const indice = Number(botao.dataset.cor);

            botao.querySelector("span").style.backgroundColor =
                moto.cores[indice].hex;

        });

        document.title = moto.nome + " | Volt Motos";

    }

    paginaCatalogo.hidden = true;
    paginaDetalhes.hidden = false;

    window.scrollTo(0, 0);

}

const menuBotao = document.getElementById("menuBotao");
const menu = document.getElementById("menu");

menuBotao.addEventListener("click", function () {
    menu.classList.toggle("aberto");
});

document.addEventListener("click", function (evento) {

    const link = evento.target.closest('a[href^="#"]');

    if (!link) {
        return;
    }

    menu.classList.remove("aberto");

    if (!paginaDetalhes.hidden) {

        evento.preventDefault();

        const destino = link.getAttribute("href").substring(1);

        window.location.href = caminhoArquivo() + "#" + destino;

    }

});

document.getElementById("voltarCatalogo").addEventListener("click", function () {

    window.location.href = caminhoArquivo() + "#motos";

});

const parametros = new URLSearchParams(window.location.search);
const modeloSelecionado = parametros.get("moto");
const corSelecionada = Number(parametros.get("cor") || 0);

if (modeloSelecionado) {

    mostrarDetalhes(modeloSelecionado, corSelecionada);

} else {

    paginaCatalogo.hidden = false;
    paginaDetalhes.hidden = true;

    mostrarMotos();

}
