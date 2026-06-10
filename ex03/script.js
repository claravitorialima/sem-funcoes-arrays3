let nomes = [];
let altura = [];
let quantidade = 0;

while(true){
    nomes[quantidade] = prompt("Digite por gentileza o nome da pessoa:");
    altura[quantidade] = parseFloat(prompt("Por favor, digite a altura desta pessoa:"));
    quantidade++
    let continuar = prompt("Deseja adicionar outra pessoa? (sim/nao)");
    if (continuar != "sim" && continuar != "s"){
        break
    }
}
let maiorAltura = altura[0];
let menorAltura = altura[0];
let posicaoMaior = 0;
let posicaoMenor = 0;

for (let i = 1; i < quantidade; i++){
    if (altura[i] > maiorAltura){
        maiorAltura = altura[i];
        posicaoMaior = i;
    }
    if (altura[i] < menorAltura){
        menorAltura = altura[i];
        posicaoMenor = i;
    }
}
alert("A maior altura é " + maiorAltura + " metros e pertence a: " + nomes[posicaoMaior] + " | A menor altura é " + menorAltura + " metros e pertence a: " + nomes[posicaoMenor]);