const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function calculo(num1, num2, operacao) {
  if (operacao === "soma") {
    return num1 + num2;
  } else if (operacao === "subtração") {
    return num1 - num2;
  } else {
    return "Operação inválida!";
  }
}

rl.question("Digite o primeiro número: ", (n1) => {
  rl.question("Digite a operação (soma ou subtração): ", (op) => {
    rl.question("Digite o segundo número: ", (n2) => {
      const num1 = Number(n1);
      const num2 = Number(n2);
      const resultado = calculo(num1, num2, op.toLowerCase());
      console.log(`O resultado é: ${resultado}.`);
      rl.close();
    });
  });
});
