let idades = [];
let maiorIdade = 0;
let posicaoMaiorIdade = 0;

for (let i = 0; i < 4; i ++){
    let idade = parseInt(prompt("Digite por gentileza a idade da pessoa " + (i + 1) + ":"));
    idades[i] = idade; //armazena a idade no vetor
    if (idade > maiorIdade){ //verifica se a idade digitada foi maior do que a maior idade armazenada
        maiorIdade = idade; //atualiza a maior idade
        posicaoMaiorIdade = i; //atualiza a posição maior idade
    } 
} 
alert("A maior idade que foi digitada foi: " + maiorIdade + " e a posição em que foi digitada a maior idade foi: " + posicaoMaiorIdade);