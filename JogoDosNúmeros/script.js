const numeroSecreto = Math.floor(Math.random() * 100) + 1;

const botao = document.getElementById("verificar");

botao.addEventListener("click", function() {

    const palpite = Number(document.getElementById("palpite").value);

    const mensagem = document.getElementById("mensagem");

    if (palpite < 1 || palpite > 100 || document.getElementById("palpite").value === "") {

        mensagem.textContent = "Digite um número entre 1 e 100!";

    }

    else if (palpite < numeroSecreto) {

        mensagem.textContent = "O número secreto é MAIOR!";

    }

    else if (palpite > numeroSecreto) {

        mensagem.textContent = "O número secreto é MENOR!";

    }

    else {

        mensagem.textContent = "Parabéns! Você acertou!";

        botao.disabled = true;

    }

});