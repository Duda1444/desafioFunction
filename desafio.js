function CalcularMedia (nota1, nota2) {
    return (nota1+nota2) /2
}

function  verificarSituacao (media) {
    if (media >= 7) {
        console.log("situação: aprovado")
    }else if (media >=5 && media <7) {
       console.log("Situação: Vai precisar de recuperação!")
    } else {
        console.log("situação: Reprovado!")
    }
}

function mostrarResultado(nome, media, situacao) {
    console.log (`Nome: ${nome}`);
    console.log (`Média: ${media}`);
    console.log (`Situação: ${situacao}`);
}

let nome = "Matheus";
let nota1 = 5;
let nota2 = 9;

let media = calcularMedia(nota1, nota2);
let situacao = verificarSituacao(media);




console.log (mostrarResultado(nome, media, situacao));
