let nomes = [];
let sexos = [];
let salarios = [];

for (let i = 0; i < 5; i++){
    nomes[i] = prompt("Digite o nome do funcionário(a) " + (i + 1) + ":");
    sexos[i] = prompt("Digite o sexo (masculino ou feminino) do funcionário(a) " + (i + 1) + ":");
    salarios[i] = parseInt(prompt("Digite o salário do funcionário(a) " + (i + 1) + ":"));
} 
alert("Funcionárias mulheres que ganham mais de R$5.000,00: ");
let encontrou = false; 
for (let i = 0; i < 5; i++){
    if ((sexos[i] === "feminino") && salarios[i] > 5000){ //&& significa E
        alert("Nome: " + nomes[i] + " | Sexo: " + sexos[i] + " | Salário: R$ " + salarios[i].toFixed(2));
    encontrou = true;
    }
}
if (!encontrou){ //! significa "não"
    alert("Nenhuma funcionária atende aos critérios estabelecidos");
}