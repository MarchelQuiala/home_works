// Requisição a API

fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then(response => response.json())
    .then(data => {
        console.log("Dados recebidos:", data);
    })
    .catch(error => {
        console.log("Erro:", error);
    });