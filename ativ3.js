const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function perguntar(pergunta) {
  return new Promise(resolve => rl.question(pergunta, resposta => resolve(resposta)));
}

async function main() {

  const distancia = parseFloat(await perguntar("Informe a distância em quilômetros: "));
  const qtdPecas = parseInt(await perguntar("Informe a quantidade de peças: "));
  const regiao = parseInt(await perguntar("Informe a região (1 = Sul, 2 = Sudeste, 3 = Centro-oeste): "));
  const rastreamento = (await perguntar("Deseja rastreamento? (S/N): ")).toUpperCase();


  let valorPeca = 0;
  let desconto = 0;

  if (regiao === 1) {
    valorPeca = 1.00;
    desconto = 0.10;
  } else if (regiao === 2) {
    valorPeca = 1.20;
    desconto = 0.12;
  } else if (regiao === 3) {
    valorPeca = 1.30;
    desconto = 0.13;
  } else {
    console.log("Região inválida!");
    rl.close();
    return;
  }


  let valorPecas = 0;
  if (qtdPecas <= 1000) {
    valorPecas = qtdPecas * valorPeca;
  } else {
    valorPecas = (1000 * valorPeca) + ((qtdPecas - 1000) * (valorPeca * (1 - desconto)));
  }


  const valorKm = distancia * 0.50;


  const taxaRastreamento = (rastreamento === "S") ? 200.00 : 0.00;


  const total = valorPecas + valorKm + taxaRastreamento;


  console.log("\n--- RESULTADO DO FRETE ---");
  console.log(`Taxa do rastreamento: R$ ${taxaRastreamento.toFixed(2)}`);
  console.log(`Valor do frete pelas peças: R$ ${valorPecas.toFixed(2)}`);
  console.log(`Valor do frete por quilômetro: R$ ${valorKm.toFixed(2)}`);
  console.log(`TOTAL DO FRETE: R$ ${total.toFixed(2)}`);

  rl.close();
}

main();
