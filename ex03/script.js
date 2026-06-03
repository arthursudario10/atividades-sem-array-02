let numeros = [];
let multiplos = "";

for (let i = 0; i < 15; i++) {
    let numero = Number(prompt(`Digite o ${i + 1}º número:`));
    numeros.push(numero);
}

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 10 === 0) {
        multiplos += `Posição ${i}\n`;
    }
}

alert(
    `Vetor: ${numeros.join(", ")}\n\n` +
    `Posições dos múltiplos de 10:\n${multiplos}`
);