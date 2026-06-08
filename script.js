const formulario = document.getElementById("formulario");
const listaUsuarios = document.getElementById("listaUsuarios");
const limparLista = document.getElementById("limparLista");

formulario.addEventListener("submit", function (event) {

    // Impede o recarregamento da página
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const senha = document.getElementById("senha").value;
    const telefone = document.getElementById("telefone").value;
    const dataNascimento = document.getElementById("dataNascimento").value;
    const email = document.getElementById("email").value;

    // Validação
    if (
        nome === "" ||
        senha === "" ||
        telefone === "" ||
        dataNascimento === "" ||
        email === ""
    ) {
        console.error("Todos os campos devem ser preenchidos!");
        return;
    }

    // Criando elemento dinamicamente
    const item = document.createElement("li");

    item.textContent =
        `Nome: ${nome} | Telefone: ${telefone} | Nascimento: ${dataNascimento} | E-mail: ${email}`;

    listaUsuarios.appendChild(item);

    formulario.reset();
});

// Limpar lista
limparLista.addEventListener("click", function () {
    listaUsuarios.innerHTML = "";
});