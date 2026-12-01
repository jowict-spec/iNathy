import { produtos } from "./dados.js";
import { adicionarAoCarrinho, lerCarrinho, formatarPreco } from "./utils.js";

const lista = document.querySelector("#lista-produtos");
const busca = document.querySelector("#busca-produtos");
const filtro = document.querySelector("#filtro-categoria");
const contador = document.querySelector("#contador-carrinho");
const mensagem = document.querySelector("#mensagem-produtos");

const parcelas = 12;

// Criar o card de produto
function criarProduto(produto) {
    const card = document.createElement("article");

    card.className = "produto";

    card.innerHTML = `
        <img src="${produto.imagem}" alt="${produto.nome}">
        <h3>${produto.nome}</h3>
        <p class="preco">${formatarPreco(produto.preco)}</p>
        <p class="parcelas">
            ou ${parcelas}x de ${formatarPreco(produto.preco / parcelas)}
        </p> `;

    const botao = document.createElement("button");

    botao.textContent = "Adicionar ao carrinho";

    botao.addEventListener("click", function() {
        comprarProduto(produto.id);
    });

    card.appendChild(botao);

    return card;
}

// Exibir os produtos de acordo com a busca e o filtro
function mostrarProdutos() {
    lista.innerHTML = "";

    const texto = busca.value.trim().toLowerCase();
    const categoria = filtro.value;

    let encontrados = 0;

    for (let i = 0; i < produtos.length; i++) {
        const produto = produtos[i];

        const nome = produto.nome.toLowerCase();

        const correspondeBusca = nome.includes(texto);

        const correspondeCategoria =
            categoria === "todos" ||
            produto.categoria === categoria;

        if (correspondeBusca && correspondeCategoria) {
            const card = criarProduto(produto);

            lista.appendChild(card);

            encontrados++;
        }
    }

    if (encontrados === 0) {
        lista.textContent = "Nenhum produto encontrado.";
    }
}

// Adicionar um produto ao carrinho
function comprarProduto(id) {
    try {
        adicionarAoCarrinho(id);

        mensagem.textContent = "Produto adicionado ao carrinho!";

        atualizarContador();

    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

// Atualizar a quantidade de itens no carrinho
function atualizarContador() {
    try {
        const carrinho = lerCarrinho();

        let quantidade = 0;

        for (let i = 0; i < carrinho.length; i++) {
            quantidade += carrinho[i].quantidade;
        }

        contador.textContent = quantidade;

    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

// Eventos
busca.addEventListener("input", mostrarProdutos);

filtro.addEventListener("change", mostrarProdutos);

// Inicialização da página
mostrarProdutos();
atualizarContador();
