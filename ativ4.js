const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function perguntar(pergunta) {
  return new Promise(resolve => rl.question(pergunta, resposta => resolve(resposta)));
}

async function main() {

  const codigo = parseInt(await perguntar("Informe o código do funcionário: "));
  const horas = parseFloat(await perguntar("Informe o número de horas trabalhadas no mês: "));
  const turno = (await perguntar("Informe o turno (M = Matutino, V = Vespertino, N = Noturno): ")).toUpperCase();
  const categoria = (await perguntar("Informe a categoria (F = Funcionário, G = Gerente): ")).toUpperCase();
  const salarioMinimo = parseFloat(await perguntar("Informe o valor do salário mínimo estadual: "));


  let valorHora = 0;
  if (categoria === "F") {
    if (turno === "M" || turno === "V") {
      valorHora = salarioMinimo * 0.04;
    } else if (turno === "N") {
      valorHora = salarioMinimo * 0.02;
    }
  } else if (categoria === "G") {
    if (turno === "M" || turno === "V") {
      valorHora = salarioMinimo * 0.05;
    } else if (turno === "N") {
      valorHora = salarioMinimo * 0.03;
    }
  } else {
    console.log("Categoria inválida!");
    rl.close();
    return;
  }

  const salarioInicial = horas * valorHora;

  let auxilio = 0;
  if (salarioInicial <= 800) {
    auxilio = salarioInicial * 0.25;
  } else if (salarioInicial <= 1200) {
    auxilio = salarioInicial * 0.20;
  } else {
    auxilio = salarioInicial * 0.15;
  }

  const salarioFinal = salarioInicial + auxilio;

  console.log("\n--- FOLHA DE PAGAMENTO ---");
  console.log(`Código do funcionário: ${codigo}`);
  console.log(`Horas trabalhadas: ${horas}`);
  console.log(`Valor da hora trabalhada: R$ ${valorHora.toFixed(2)}`);
  console.log(`Salário inicial: R$ ${salarioInicial.toFixed(2)}`);
  console.log(`Auxílio-alimentação: R$ ${auxilio.toFixed(2)}`);
  console.log(`Salário final: R$ ${salarioFinal.toFixed(2)}`);

  rl.close();
}

main();
