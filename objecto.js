// Criando objeto pessoa

let pessoa = {
    nome: "Carlos",
    idade: 30,
    profissao: "Desenvolvedor",

    cumprimentar: function () {
        console.log("Olá, meu nome é " + this.nome);
    }
};

// Chamando método
pessoa.cumprimentar();