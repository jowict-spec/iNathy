import { produtos } from "./dados.js";

// Busca um produto pelo ID
export function buscarProduto(id) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            return produtos[i];
        }
    }

    return null;
}

// Recuperar o carrinho
export function lerCarrinho() {
    try {
        const dados = localStorage.getItem("carrinho");

        if (dados === null) {
            return [];
        }

        const carrinho = JSON.parse(dados);

        if (!Array.isArray(carrinho)) {
            throw new Error("Carrinho inválido.");
        }

        for (let i = 0; i < carrinho.length; i++) {
            const item = carrinho[i];

            if (!item || buscarProduto(item.id) === null ||
                !Number.isInteger(item.quantidade) ||
                item.quantidade <= 0) {
                throw new Error("Item inválido no carrinho.");
            }
        }

        return carrinho;

    } catch (erro) {
        throw new Error("Não foi possível ler o carrinho: " + erro.message);
    }
}

// Salvar carrinho
export function salvarCarrinho(carrinho) {
    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    return true;
}

// Adicionar produto ao carrinho
export function adicionarAoCarrinho(id) {
    if (buscarProduto(id) === null) {
        throw new Error("Produto não encontrado.");
    }

    const carrinho = lerCarrinho();

    for (let i = 0; i < carrinho.length; i++) {
        if (carrinho[i].id === id) {
            carrinho[i].quantidade++;

            return salvarCarrinho(carrinho);
        }
    }

    carrinho.push({
        id: id,
        quantidade: 1
    });

    return salvarCarrinho(carrinho);
}

// Aumentar ou diminuir a quantidade de um produto
export function alterarQuantidade(id, diferenca) {
    if (diferenca !== 1 && diferenca !== -1) {
        throw new Error("Alteração de quantidade inválida.");
    }

    const carrinho = lerCarrinho();

    for (let i = 0; i < carrinho.length; i++) {
        if (carrinho[i].id === id) {
            carrinho[i].quantidade += diferenca;

            if (carrinho[i].quantidade === 0) {
                carrinho.splice(i, 1);
            }

            return salvarCarrinho(carrinho);
        }
    }

    throw new Error("Produto não está no carrinho.");
}

// Remove um produto do carrinho
export function removerDoCarrinho(id) {
    const carrinho = lerCarrinho();

    for (let i = 0; i < carrinho.length; i++) {
        if (carrinho[i].id === id) {
            carrinho.splice(i, 1);

            return salvarCarrinho(carrinho);
        }
    }

    throw new Error("Produto não está no carrinho.");
}

// Calcular os valores da compra
export function calcularTotais() {
    const carrinho = lerCarrinho();

    let subtotal = 0;
    let frete = 0;
    let desconto = 0;

    for (let i = 0; i < carrinho.length; i++) {
        const produto = buscarProduto(carrinho[i].id);

        subtotal += produto.preco * carrinho[i].quantidade;
    }

    subtotal = Math.round(subtotal * 100) / 100;

    if (subtotal > 0 && subtotal < 2000) {
        frete = 29.90;
    }

    if (subtotal >= 5000) {
        desconto = Math.round(subtotal * 0.05 * 100) / 100;
    }

    const total = Math.round((subtotal + frete - desconto) * 100) / 100;

    return {
        subtotal: subtotal,
        frete: frete,
        desconto: desconto,
        total: total
    };
}

// Formatação em reais
export function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Atualizar contador
export function atualizarContador() {
    const contador = document.querySelector("#contador-carrinho");
    const carrinho = lerCarrinho();
    let quantidade = 0;

    for (let i = 0; i < carrinho.length; i++) {
        quantidade += carrinho[i].quantidade;
    }

    if (contador) {
        contador.textContent = quantidade;
    }
}
