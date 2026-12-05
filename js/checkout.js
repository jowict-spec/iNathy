import { lerCarrinho, buscarProduto, calcularTotais, formatarPreco, salvarCarrinho, atualizarContador } from "./utils.js";
import { obterUsuarioAtual } from "./auth.js";

const form = document.querySelector("#form-checkout");
const resumo = document.querySelector("#resumo-pedido");
const mensagem = document.querySelector("#mensagem-erro");
const confirmacao = document.querySelector("#confirmacao-pedido");
const botao = form.querySelector("button");

// Exibir resumo
function mostrarResumo() {
    const carrinho = lerCarrinho();
    const valores = calcularTotais();
    resumo.innerHTML = "";
    for (let i = 0; i < carrinho.length; i++) {
        const item = carrinho[i];
        const produto = buscarProduto(item.id);
        const linha = document.createElement("div");
        linha.className = "resumo-item";
        linha.innerHTML = `<span>${produto.nome} (${item.quantidade}x)</span><strong>${formatarPreco(produto.preco * item.quantidade)}</strong>`;
        resumo.appendChild(linha);
    }
    if (carrinho.length === 0) {
        resumo.textContent = "Nenhum produto no carrinho.";
    }
    resumo.innerHTML += `
        <div class="linha-resumo"><span>Subtotal</span><strong>${formatarPreco(valores.subtotal)}</strong></div>
        <div class="linha-resumo"><span>Frete</span><strong>${formatarPreco(valores.frete)}</strong></div>
        <div class="linha-resumo"><span>Desconto</span><strong>${formatarPreco(valores.desconto)}</strong></div>
        <div class="linha-resumo linha-total"><span>Total</span><strong>${formatarPreco(valores.total)}</strong></div>
    `;
}

// Validar entrega
function validarEntrega() {
    const campos = ["nome", "email", "telefone", "endereco", "cidade", "cep"];
    for (let i = 0; i < campos.length; i++) {
        const campo = document.querySelector("#" + campos[i]);
        if (campo.value.trim() === "" || !campo.validity.valid) {
            throw new Error("Preencha corretamente o campo: " + campos[i] + ".");
        }
    }
}

// Finalizar pedido
function finalizarPedido(evento) {
    evento.preventDefault();
    mensagem.textContent = "";
    try {
        if (lerCarrinho().length === 0) {
            throw new Error("Seu carrinho está vazio.");
        }
        validarEntrega();
        const valores = calcularTotais();
        salvarCarrinho([]);
        atualizarContador();
        mostrarResumo();
        botao.disabled = true;
        confirmacao.textContent = "Pedido confirmado! Total: " + formatarPreco(valores.total) + ". Compra simulada, sem cobrança.";
    } catch (erro) {
        mensagem.textContent = erro.message;
    }
}

// Preencher dados da conta
try {
    const usuario = obterUsuarioAtual();
    if (usuario !== null) {
        document.querySelector("#nome").value = usuario.nome;
        document.querySelector("#email").value = usuario.email;
    }
    mostrarResumo();
} catch (erro) {
    mensagem.textContent = erro.message;
}

form.addEventListener("submit", finalizarPedido);
