import *as readline from "readline";

const leia = readline.createInterface({
    input: process.stdin,
        output: process.stdout
})

function perguntar (pergunta: string): Promise<string> {
    return new Promise((resolve) =>{
        leia.question(pergunta,(resposta: string) => {
            resolve(resposta);
        })
    })
}

function validarNota (nota: number): boolean{
    return !Number.isNaN(nota) && nota >=0 && nota <=10;
}
function calcularMedia(notas: number[]): number {
    let soma = 0;

    for (let nota of notas) {
        soma += nota;
    }
    return soma / notas.length;
}
function maiorNota(notas: number[]): number {
    let maior = notas[0];
    for (let nota of notas) {
        if (nota > maior) {
            maior = nota;
        }
    }
    return maior;
}
function menorNota(notas: number[]): number {
    let menor = notas[0];
    for (let nota of notas) {
        if (nota < menor) {
            menor = nota;
        }
    }
    return menor;
}

function contarNotasAltas(notas: number[]): number {
    let quantidade = 0;
    for (let nota of notas) {
        if (nota >= 8) {
            quantidade++;
        }
    }
    return quantidade;
}
function classificarAvaliacao(media: number): string {

    if (media < 5) {
        return "Fraco";
    }

    if (media < 7) {
        return "Regular";
    }

    if (media < 9) {
        return "Muito bom";
    }

    return "Excelente";
}

function exibirRelatorio(
    titulo: string,
    notas: number[],
    media: number,
    maior: number,
    menor: number,
    quantidadeNotasAltas: number,
    classificacao: string
): void {

    console.log("\n AVALIAÇÃO \n");

    console.log("Filme/Jogo:", titulo);
    console.log("Notas:", notas.join(", "));
    console.log("Média:", media.toFixed(1));
    console.log("Maior nota:", maior);
    console.log("Menor nota:", menor);
    console.log("Notas >= 8:", quantidadeNotasAltas);
    console.log("Classificação:", classificacao);

}
async function pergunta(): Promise<void> {

    console.log("  AVALIADOR DE FILMES OU JOGOS \n");

    const nomeFilmeJogo: string = String(
        await perguntar("Nome do filme ou jogo: ")
    );
    const notas: number[] = [];

    for (let i = 0; i < 5; i++) {

        const nota: number = Number(
            await perguntar(`Digite a nota ${i + 1}: `)
        );

        if (!validarNota(nota)) {
            console.log(
                "\nErro: a nota deve ser um número inteiro entre 0 e 10."
            );
            leia.close();
            return;
        }
        notas.push(nota);
    }

    const media: number = calcularMedia(notas);

    const maior: number = maiorNota(notas);

    const menor: number = menorNota(notas);

    const quantidadeNotasAltas: number =
        contarNotasAltas(notas);

    const classificacao: string =
        classificarAvaliacao(media);


    exibirRelatorio(
        nomeFilmeJogo,
        notas,
        media,
        maior,
        menor,
        quantidadeNotasAltas,
        classificacao
    );


    leia.close();
}


pergunta();