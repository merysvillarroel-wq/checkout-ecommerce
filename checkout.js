// ========================================
// SECAO 1 - CARRINHO
// ========================================

function calcularSubtotal(itens) {
    let subtotal = 0;

    for (let item of itens) {
        subtotal += item.preco * item.quantidade;
    }

    return subtotal;
}

function contarItens(itens) {
    let total = 0;

    for (let item of itens){
        total += item.quantidade;
    }
    
    return total;
}



// =======================================
// SECAO 2 -CUPONS DE DESCONTO
// =======================================

function aplicarCupom(subtotal, codigo) {
    let total = subtotal;

    if (codigo === "DESC10") {
        total = subtotal * 0.90;
    } else if (codigo === "DESC20" && subtotal >= 200){
        total = subtotal * 0.80;       
    } else if (codigo === "FRETEGRATIS"){
        total = subtotal - 15; 
    }

    if (total < 0) {
        total = 0;
    }

    return total;
}


// ========================================
// SECAO 3 - FINALIZACAO DA COMPRA
// ========================================

function finalizarCompra(itens, codigoCupom) {
    const subtotal = calcularSubtotal(itens);
    const total = aplicarCupom(subtotal, codigoCupom);
    const quantidade = contarItens(itens);
    const desconto = total - subtotal;

    return {
        quantidadeItens: quantidade,
        subtotal: subtotal,
        desconto: desconto,
        total: total
    };
}


// ========================================
// SECAO 4 - TESTES
// ========================================

const itens = [
    { nome: "Camiseta", preco: 50, quantidade: 2 },
    { nome: "Tenis", preco: 150, quantidade: 1 }
];


console.log(finalizarCompra(itens, "DESC10"));
console.log(finalizarCompra(itens, "DESC10"));
console.log(finalizarCompra(itens, "DESC10"));
console.log(finalizarCompra(itens, "DESC"));

// TODO: adicionar os demais cenarios de teste.