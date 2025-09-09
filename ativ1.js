const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function perguntar(pergunta) {
  return new Promise((resolve) => {
    rl.question(pergunta, (resposta) => resolve(resposta));
  });
}

async function main() {
  try {

    const nome = await perguntar("Informe o seu nome: ");

    const alturaCm = parseFloat(await perguntar("Informe sua altura em centímetros: "));

    const peso = parseFloat(await perguntar("Informe seu peso em quilos: "));

    const alturaM = alturaCm / 100;

    const imc = peso / (alturaM ** 2);


    let classificacao = "";
    if (imc < 16) {
      classificacao = "Baixo peso muito grave";
    } else if (imc >= 16 && imc <= 16.99) {
      classificacao = "Baixo peso grave";
    } else if (imc >= 17 && imc <= 18.49) {
      classificacao = "Baixo peso";
    } else if (imc >= 18.5 && imc <= 24.99) {
      classificacao = "Peso normal";
    } else if (imc >= 25 && imc <= 29.99) {
      classificacao = "Sobrepeso";
    } else if (imc >= 30 && imc <= 34.99) {
      classificacao = "Obesidade grau I";
    } else if (imc >= 35 && imc <= 39.99) {
      classificacao = "Obesidade grau II";
    } else {
      classificacao = "Obesidade grau III";
    }

    console.log(`\n${nome} possui índice de massa corporal igual a ${imc.toFixed(2)}, sendo classificado como: ${classificacao}.`);

  } catch (err) {
    console.error("Erro ao executar o programa:", err);
  } finally {
    rl.close();
  }
}

main();
