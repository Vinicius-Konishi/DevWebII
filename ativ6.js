const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function dataPorExtenso(data) {
  const meses = [
    "janeiro", "fevereiro", "março", "abril", "maio", "junho",
    "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"
  ];

  const partes = data.split("/");
  const dia = partes[0];
  const mes = meses[parseInt(partes[1]) - 1];
  const ano = partes[2];

  return `${dia} de ${mes} de ${ano}`;
}

rl.question("Digite a data no formato dd/mm/aaaa: ", (entrada) => {
  console.log(`Data por extenso: ${dataPorExtenso(entrada)}`);
  rl.close();
});
