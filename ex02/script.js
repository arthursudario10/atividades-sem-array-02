let idades = [];
let resultado = "";

for (let i = 0; i < 7; i++) {
    let idade = Number(prompt(`Digite a idade da ${i + 1}ª pessoa:`));
    idades.push(idade);
}
for (let i = 0; i < idades.length; i++) {
    if(idades[i] > 25) {
        resultado += `Posição ${i}\n`;
    }
}
alert(`Pessoas com mais de 25 anos estão nas posições:\n${resultado}`);

