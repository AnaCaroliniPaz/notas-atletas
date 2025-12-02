function calcularResultados(atletas) {
  for (let i = 0; i < atletas.length; i++) {
    let atleta = atletas[i];
    let notas = atleta.notas;

    // Ordena as notas do menor para o maior
    let notasOrdenadas = notas.sort((a, b) => a - b);

    // Remove a menor (posição 0) e a maior (última posição)
    let notasComputadas = notasOrdenadas.slice(1, 4);

    // Soma as notas restantes
    let soma = 0;
    notasComputadas.forEach(function(nota) {
      soma += nota;
    });

    // Calcula a média
    let media = soma / notasComputadas.length;

    // Exibição
    console.log(`Atleta: ${atleta.nome}`);
    console.log(`Notas Obtidas: ${notasOrdenadas.join(",")}`);
    console.log(`Média Válida: ${media}`);
    console.log("");
  }
}

let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88]
  },
  {
    nome: "Fernando Puntel",
    notas:  [8, 10, 10, 7, 9.33]
  },
  {
    nome: "Daiane Jelinsky",
    notas: [7, 10, 9.5, 9.5, 8]
  },
  {
    nome: "Bruno Castro",
    notas: [10, 10, 10, 9, 9.5]
  }
];

calcularResultados(atletas);
