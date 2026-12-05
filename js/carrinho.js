import { lerCarrinho, buscarProduto, alterarQuantidade, removerDoCarrinho, calcularTotais, formatarPreco, atualizarContador } from "./utils.js";

const lista = document.querySelector("#lista-carrinho");
const mensagem = document.querySelector("#mensagem-carrinho");
const irCheckout = document.querySelector("#ir-checkout");

// Criar item do carrinho
function criarItem(item) {
    const produto = buscarProduto(item.id);
    const card = document.createElement("article");
    card.className = "item-carrinho";
    card.innerHTML = `
        <img src="${produto.imagem}" alt="${produto.nome}">
        <div class="informacoes-produto">
            <h3>${produto.nome}</h3>
            <p>${formatarPreco(produto.preco)} por unidade</p>
            <div class="controles-quantidade">
                <button type="button" class="diminuir" aria-label="Diminuir quantidade">−</button>
                <span>${item.quantidade}</span>
                <button type="button" class="aumentar" aria-label="Aumentar quantidade">+</button>
            </div>
        </div>
        <div>
            <strong>${formatarPreco(produto.preco * item.quantidade)}</strong>
            <button type="button" class="botao-remover">Remover</button>
        </div>
    `;

    card.querySelector(".diminuir").addEventListener("click", function() {
        mudarQuantidade(item.id, -1);
    });
    card.querySelector(".aumentar").addEventListener("click", function() {
        mudarQuantidade(item.id, 1);
    });
    card.querySelector(".botao-remover").addEventListener("click", function() {
        excluirItem(item.id);
    });
    return card;
}

// Mostrar totais
function atualizarTotais() {
    const valores = calcularTotais();
    document.querySelector("#subtotal").textContent = formatarPreco(valores.subtotal);
    document.querySelector("#frete").textContent = formatarPreco(valores.frete);
    document.querySelector("#desconto").textContent = formatarPreco(valores.desconto);
    document.querySelector("#total").textContent = formatarPreco(valores.total);
}

// Exibir carrinho
function mostrarCarrinho() {
    try {
        const carrinho = lerCarrinho();
        lista.innerHTML = "";
        for (let i = 0; i < carrinho.length; i++) {
            lista.appendChild(criarItem(carrinho[i]));
        }
        if (carrinho.length === 0) {
            lista.textContent = "Seu carrinho está vazio.";
            irCheckout.className = "botao botao-escuro botao-largo atalho-desativado";
        } else {
            irCheckout.className = "botao botao-escuro botao-largo";
        }
        atualizarTotais();
        atualizarContador();
    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

// Alterar quantidade
function mudarQuantidade(id, diferenca) {
    try {
        alterarQuantidade(id, diferenca);
        mensagem.textContent = "";
        mostrarCarrinho();
    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

// Remover item
function excluirItem(id) {
    try {
        removerDoCarrinho(id);
        mensagem.textContent = "";
        mostrarCarrinho();
    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

// Impedir checkout vazio
irCheckout.addEventListener("click", function(evento) {
    try {
        if (lerCarrinho().length === 0) {
            throw new Error("Adicione um produto antes de continuar.");
        }
    } catch (erro) {
        evento.preventDefault();
        mensagem.textContent = erro.message;
    }
});

mostrarCarrinho();
