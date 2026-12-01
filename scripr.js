
const usuario = {
    nome: "Maria",
    idade: 20,
    status: "Online",
    aplicativo: "WhatsApp"
};

console.log("Nome:", usuario.nome);
console.log("Idade:", usuario.idade);
console.log("Status:", usuario.status);
console.log("Aplicativo:", usuario.aplicativo);

const alternativas = [
    "HTML",
    "CSS",
    "JavaScript",
    "Python"
];

const elemento = document.getElementById("alternativas");

alternativas.forEach((alternativa) => {
    const botao = document.createElement("button");

    botao.textContent = alternativa;

    elemento.appendChild(botao);
});

function mostrarAlternativas(alternativas) {
    const elemento = document.getElementById("alternativas");

    // Limpa as alternativas anteriores
    elemento.innerHTML = "";

    // Cria os novos botões
    alternativas.forEach((alternativa) => {
        const botao = document.createElement("button");

        botao.textContent = alternativa;

        elemento.appendChild(botao);
    });
}

const botao = document.getElementById("botao");

function mostrarDica() {
    document.getElementById("mensagem").textContent =
        "Continue tentando! Você está no caminho certo!";
}

botao.addEventListener("click", mostrarDica);

function mostrarResultado() {
    const nome = document.getElementById("nome").value;

    const mensagem = document.getElementById("mensagem");

    const acertos = 8;

    mensagem.textContent =
        `Parabéns, ${nome}! Você acertou ${acertos} perguntas!`;

    document.body.style.backgroundColor = "#d4edda";
}
