const palavras = [
    "CARRO",
    "LIVRO",
    "PORTA",
    "NUVEM",
    "VERDE",
    "SALTO",
    "MUNDO",
    "SORTE"
];

let palavraSecreta;
let tentativaAtual;
let linhas = [];

const tabuleiro = document.getElementById("tabuleiro");
const formulario = document.getElementById("formPalpite");
const campo = document.getElementById("palpite");
const mensagem = document.getElementById("mensagem");
const botaoNovo = document.getElementById("novoJogo");

// Inicia o jogo
function iniciarJogo() {

    palavraSecreta = palavras[Math.floor(Math.random() * palavras.length)];

    tentativaAtual = 0;
    linhas = [];

    tabuleiro.innerHTML = "";
    mensagem.textContent = "";

    campo.disabled = false;
    campo.value = "";

    document.getElementById("tentar").disabled = false;
    botaoNovo.hidden = true;

    // Cria as 6 linhas com 5 letras
    for (let i = 0; i < 6; i++) {

        const linha = document.createElement("div");
        linha.className = "linha";

        for (let j = 0; j < 5; j++) {

            const letra = document.createElement("div");

            letra.className = "letra";

            linha.appendChild(letra);

        }

        tabuleiro.appendChild(linha);
        linhas.push(linha);

    }

}

// Verifica as letras do palpite
function verificarPalavra(palpite) {

    let resultado = Array(5).fill("errada");
    let quantidade = {};

    // Primeiro verifica as letras na posição correta
    for (let i = 0; i < 5; i++) {

        if (palpite[i] === palavraSecreta[i]) {

            resultado[i] = "certa";

        } else {

            quantidade[palavraSecreta[i]] =
                (quantidade[palavraSecreta[i]] || 0) + 1;

        }

    }

    // Depois verifica as letras na posição errada
    for (let i = 0; i < 5; i++) {

        if (resultado[i] !== "certa" && quantidade[palpite[i]] > 0) {

            resultado[i] = "existe";
            quantidade[palpite[i]]--;

        }

    }

    return resultado;

}

// Recebe o palpite
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const palpite = campo.value
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toUpperCase();

    if (!/^[A-Z]{5}$/.test(palpite)) {

        mensagem.textContent = "Digite exatamente 5 letras!";
        return;

    }

    const cores = verificarPalavra(palpite);

    const celulas = linhas[tentativaAtual].children;

    // Mostra as letras e suas cores
    for (let i = 0; i < 5; i++) {

        celulas[i].textContent = palpite[i];
        celulas[i].classList.add(cores[i]);

    }

    tentativaAtual++;

    // Verifica se acertou
    if (palpite === palavraSecreta) {

        mensagem.textContent = "Parabéns! Você acertou!";
        finalizarJogo();

    }

    // Verifica se acabaram as tentativas
    else if (tentativaAtual === 6) {

        mensagem.textContent = "Fim de jogo! A palavra era " + palavraSecreta;
        finalizarJogo();

    }

    else {

        mensagem.textContent = "Você ainda tem " + (6 - tentativaAtual) + " tentativas!";

    }

    campo.value = "";

});

// Finaliza o jogo
function finalizarJogo() {

    campo.disabled = true;

    document.getElementById("tentar").disabled = true;

    botaoNovo.hidden = false;

}

// Reinicia o jogo
botaoNovo.addEventListener("click", iniciarJogo);

// Começa a primeira partida
iniciarJogo();