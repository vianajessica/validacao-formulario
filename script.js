const form = document.getElementById("contato");
const nome = document.getElementById("name");
const email = document.getElementById("email");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (nome.value === "" || email.value === "") {
        mensagem.innerText = "Preencha todos os campos.";
        mensagem.style.color = "red";
    } else {
        mensagem.innerText = "Formulário enviado com sucesso!";
        mensagem.style.color = "green";
    }
});