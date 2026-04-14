// Calcular média de um array

function calcularMedia(numeros) {
    let soma = 0;

    for (let i = 0; i < numeros.length; i++) {
        soma += numeros[i];
    }

    return soma / numeros.length;
}

// Testes
console.log(calcularMedia([10, 20, 30]));
console.log(calcularMedia([5, 15, 25, 35]));