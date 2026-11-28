let contador = 0;

const botao = document.getElementById("adicionar");
const area = document.getElementById("areaItens");

botao.addEventListener("click", function() {

    contador++;

    const novoItem = document.createElement("div");

    novoItem.className = "item";
    novoItem.textContent = contador;

    area.appendChild(novoItem);

});