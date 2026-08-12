import * as readline from "readline";


const leia = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


function perguntar(pergunta: string): Promise<string> {
    return new Promise((resolve) => {
        leia.question(pergunta, (resposta: string) => {
            resolve(resposta);
        });
    });
}
function validarNumero(numero: number): boolean {
    return !Number.isNaN(numero) &&
           Number.isInteger(numero) &&
           numero >= 0;
}
function calcularPontos(vitorias: number, empates: number): number {
    return (vitorias * 3) + empates;
}
function calcularSaldo(
    golsMarcados: number,
    golsSofridos: number
): number {
    return golsMarcados - golsSofridos;
}
function verificarSituacao(pontos: number): string {

    if (pontos >= 10) {
        return "Classificada";
    }

    if (pontos >= 6) {
        return "Ainda tem chances";
    }
    return "Eliminada";
}
function encontrarIndiceMelhorPontuacao(
    pontos: number[],
    saldos: number[]
): number {

    let indiceMelhor: number = 0;

    for (let i = 1; i < pontos.length; i++) {

        if (pontos[i] > pontos[indiceMelhor]) {

            indiceMelhor = i;

        } else if (
            pontos[i] === pontos[indiceMelhor] &&
            saldos[i] > saldos[indiceMelhor]
        ) {

            indiceMelhor = i;
        }
    }
    return indiceMelhor;
}
function encontrarIndiceMelhorSaldo(
    saldos: number[]
): number {

    let indiceMelhor: number = 0;

    for (let i = 1; i < saldos.length; i++) {

        if (saldos[i] > saldos[indiceMelhor]) {
            indiceMelhor = i;
        }
    }
    return indiceMelhor;
}
function encontrarIndiceMaisGols(
    golsMarcados: number[]
): number {

    let indiceMaior: number = 0;

    for (let i = 1; i < golsMarcados.length; i++) {

        if (golsMarcados[i] > golsMarcados[indiceMaior]) {
            indiceMaior = i;
        }
    }
    return indiceMaior;
}
function exibirTabela(
    equipes: string[],
    pontos: number[],
    saldos: number[],
    situacoes: string[]
): void {

    console.log("\n TABELA DO CAMPEONATO \n");

    console.log("Equipe\t\tPontos\tSaldo\tSituação");

    for (let i = 0; i < equipes.length; i++) {

        console.log(
            `${equipes[i]}\t\t${pontos[i]}\t${saldos[i]}\t${situacoes[i]}`
        );
    }
}


// Função principal
async function pergunta(): Promise<void> {

    console.log("\n ORGANIZADOR DE CAMPEONATO ");



    const equipes: string[] = [];
    const pontos: number[] = [];
    const saldos: number[] = [];
    const golsMarcados: number[] = [];
    const situacoes: string[] = [];

    for (let i = 0; i < 4; i++) {

        console.log(`\n--- EQUIPE ${i + 1} ---`);

        const nomeEquipe: string = String(
            await perguntar("Nome da equipe: ")
        );


        const vitorias: number = Number(
            await perguntar("Número de vitórias: ")
        );


        const empates: number = Number(
            await perguntar("Número de empates: ")
        );


        const derrotas: number = Number(
            await perguntar("Número de derrotas: ")
        );


        const golsFeitos: number = Number(
            await perguntar("Gols marcados: ")
        );


        const golsSofridos: number = Number(
            await perguntar("Gols sofridos: ")
        );

        if (
            !validarNumero(vitorias) ||
            !validarNumero(empates) ||
            !validarNumero(derrotas) ||
            !validarNumero(golsFeitos) ||
            !validarNumero(golsSofridos)
        ) {

            console.log(
                "\nErro: os valores devem ser números inteiros e não podem ser negativos."
            );

            leia.close();
            return;
        }

        const pontuacao: number =
            calcularPontos(vitorias, empates);


        const saldo: number =
            calcularSaldo(golsFeitos, golsSofridos);


        const situacao: string =
            verificarSituacao(pontuacao);

        equipes.push(nomeEquipe);
        pontos.push(pontuacao);
        saldos.push(saldo);
        golsMarcados.push(golsFeitos);
        situacoes.push(situacao);
    }

    const indiceMelhorEquipe: number =
        encontrarIndiceMelhorPontuacao(pontos, saldos);


    const indiceMelhorSaldo: number =
        encontrarIndiceMelhorSaldo(saldos);


    const indiceMaisGols: number =
        encontrarIndiceMaisGols(golsMarcados);

    exibirTabela(
        equipes,
        pontos,
        saldos,
        situacoes
    );

    console.log("\n DESTAQUES DO CAMPEONATO /n");

    console.log(
        "Melhor equipe:",
        equipes[indiceMelhorEquipe],
        `(${pontos[indiceMelhorEquipe]} pontos)`
    );

    console.log(
        "Melhor saldo:",
        equipes[indiceMelhorSaldo],
        `(${saldos[indiceMelhorSaldo]})`
    );

    console.log(
        "Mais gols marcados:",
        equipes[indiceMaisGols],
        `(${golsMarcados[indiceMaisGols]} gols)`
    );

    leia.close();
}


pergunta();