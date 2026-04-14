// Verificar se é par ou ímpar

function verificarParOuImpar(numero) {
    if (numero % 2 === 0) {
        return "Par";
    } else {
        return "Ímpar";
    }
}

// Testes
console.log(verificarParOuImpar(3));
console.log(verificarParOuImpar(4));