import { produtos } from "./dados.js";
import { adicionarAoCarrinho, atualizarContador, formatarPreco } from "./utils.js";

const lista = document.querySelector("#lista-produtos");
const busca = document.querySelector("#busca-produtos");
const filtro = document.querySelector("#filtro-categoria");
const mensagem = document.querySelector("#mensagem-produtos");
const parcelas = 12;

// Criar card
function criarProduto(produto) {
    const card = document.createElement("article");
    card.className = "produto-card";
    card.innerHTML = `
        <img src="${produto.imagem}" alt="${produto.nome}">
        <h3>${produto.nome}</h3>
        <p class="preco-produto">${formatarPreco(produto.preco)}</p>
        <p class="parcelas">ou ${parcelas}x de aproximadamente ${formatarPreco(produto.preco / parcelas)}</p>
    `;

    const botao = document.createElement("button");
    botao.className = "botao botao-escuro";
    botao.textContent = "Adicionar ao carrinho";
    botao.addEventListener("click", function() {
        comprarProduto(produto.id);
    });
    card.appendChild(botao);
    return card;
}

// Filtrar produtos
function mostrarProdutos() {
    lista.innerHTML = "";
    const texto = busca.value.trim().toLowerCase();
    const categoria = filtro.value;
    let encontrados = 0;

    for (let i = 0; i < produtos.length; i++) {
        const produto = produtos[i];
        const nome = produto.nome.toLowerCase();
        const correspondeBusca = nome.includes(texto);
        const correspondeCategoria = categoria === "todos" || produto.categoria === categoria;

        if (correspondeBusca && correspondeCategoria) {
            lista.appendChild(criarProduto(produto));
            encontrados++;
        }
    }

    if (encontrados === 0) {
        lista.textContent = "Nenhum produto encontrado.";
    }
}

// Adicionar ao carrinho
function comprarProduto(id) {
    try {
        adicionarAoCarrinho(id);
        atualizarContador();
        mensagem.textContent = "Produto adicionado ao carrinho!";
    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

// Abrir categoria da home
if (window.location.search === "?categoria=iphone") {
    filtro.value = "iphone";
} else if (window.location.search === "?categoria=ipad") {
    filtro.value = "ipad";
} else if (window.location.search === "?categoria=acessorios") {
    filtro.value = "acessorios";
}

// Eventos
busca.addEventListener("input", mostrarProdutos);
filtro.addEventListener("change", mostrarProdutos);
mostrarProdutos();
