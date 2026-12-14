// Exercício 5 - botão de contato

// 1. Pegando o botão e o parágrafo pelo id
const botaoContato = document.getElementById("botao-contato");
const paragrafoContato = document.getElementById("contato");

// 2. Quando clicar no botão, essa função roda
botaoContato.addEventListener("click", function () {
    // textContent é o texto que fica dentro do elemento
    paragrafoContato.textContent = "geovananascimentocosta08@gmail.com";

    botaoContato.textContent = "Contato exibido";
});

// Exercício 6 - Calculadora Média
// 1. Pegando os campos, o botão e o parágrafo do resultado
const campoNota1 = document.getElementById("nota1");
const campoNota2 = document.getElementById("nota2");
const botaoCalcular = document.getElementById("botao-calcular");
const paragrafoResultado = document.getElementById("resultado");

// 2. Quando clicar em Calcular...
botaoCalcular.addEventListener("click", function () {
    // O .value sempre vem como texto, então o Number() transforma em número
    // sem isso, "7" + "8" viraria "78" em vez de 15!
    const nota1 = Number(campoNota1.value);
    const nota2 = Number(campoNota2.value);

    // 3. Calcula a média: primeiro soma (por isso os parênteses), depois divide
    const media = (nota1 + nota2) / 2;

    // 4. Mostre o resultado na tela
   paragrafoResultado.textContent = "sua média é " + media;

    // 5. Verifica se foi aprovado ou reprovado
if (media >= 6) {
    paragrafoResultado.textContent += " - Aprovado";
} else {
    paragrafoResultado.textContent += " - Reprovado";
}
});