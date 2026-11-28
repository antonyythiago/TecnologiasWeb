const botao = document.getElementById("calcular");

botao.addEventListener("click", function() {

    const campo1 = document.getElementById("numero1");
    const campo2 = document.getElementById("numero2");

    const n1 = Number(campo1.value);
    const n2 = Number(campo2.value);

    const operador = document.getElementById("operador").value;

    const resultado = document.getElementById("resultado");

    if (campo1.value === "" || campo2.value === "") {
        resultado.textContent = "Preencha os dois números!";
        return;
    }

    let conta;

    if (operador === "+") {
        conta = n1 + n2;
    } 

    else if (operador === "-") {
        conta = n1 - n2;
    } 

    else if (operador === "*") {
        conta = n1 * n2;
    } 

    else if (operador === "/") {

        if (n2 === 0) {
            resultado.textContent = "Não é possível dividir por zero!";
            return;
        }

        conta = n1 / n2;
    }

    resultado.textContent = "Resultado: " + conta;

});