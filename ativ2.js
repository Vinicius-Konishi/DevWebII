const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function perguntar(pergunta) {
  return new Promise(resolve => rl.question(pergunta, resposta => resolve(resposta)));
}

async function main() {

  const idade = parseInt(await perguntar("Informe sua idade: "));

  let faixa = "";
  if (idade >= 0 && idade < 15) {
    faixa = "Criança";
  } else if (idade >= 15 && idade < 30) {
    faixa = "Jovem";
  } else if (idade >= 30 && idade < 60) {
    faixa = "Adulto";
  } else if (idade >= 60) {
    faixa = "Idoso";
  } else {
    faixa = "Idade inválida";
  }

  console.log(`\nVocê foi classificado como: ${faixa}`);

  const n1 = parseFloat(await perguntar("Informe a nota da Atividade prática em laboratório: "));
  const n2 = parseFloat(await perguntar("Informe a nota da Prova do semestre: "));
  const n3 = parseFloat(await perguntar("Informe a nota do Trabalho teórico: "));

  const peso1 = 2, peso2 = 5, peso3 = 3;
  const media = ((n1 * peso1) + (n2 * peso2) + (n3 * peso3)) / (peso1 + peso2 + peso3);

  let conceito = "";
  if (media >= 9 && media <= 10) conceito = "A";
  else if (media >= 8) conceito = "B";
  else if (media >= 7) conceito = "C";
  else if (media >= 6) conceito = "D";
  else if (media >= 5) conceito = "E";
  else conceito = "F";

  console.log(`\nA média do aluno é = ${media.toFixed(2)} e sua classificação é ${conceito}`);

  rl.close();
}

main();
