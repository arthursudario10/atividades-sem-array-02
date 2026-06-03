let idades = [];
let soma = 0;

for (let i = 0; i < 8; i++) {
    let idade = Number(prompt(`Digite a idade da ${i + 1}ª pessoa:`));
    idades.push(idade);
    soma += idade;
}

let media = soma / idades.length;

alert(`À média das idades é ${media}`);