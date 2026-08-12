import * as readline from "readline";

const leia = readline.createInterface({
       input: process.stdin,
        output: process.stdout
})

function perguntar (pergunta: string): Promise <string> {
return new Promise ((resolve) =>{
    leia.question(pergunta, (resposta: string) =>{
        resolve(resposta);
    });
});

}
function validarNivel(nivel: number): boolean {
    return !Number.isNaN(nivel) && Number.isInteger(nivel) && nivel >= 0;
}
function validarExperienciaA(experiencia: number): boolean {
    return !Number.isNaN(experiencia) && Number.isInteger(experiencia) && experiencia >= 0;
}
function validarPontosV(vida: number): boolean {
    return !Number.isNaN(vida) && Number.isInteger(vida) && vida >= 0;
}
function validarPontosF(forca: number): boolean {
    return !Number.isNaN(forca) && Number.isInteger(forca) && forca >= 0;
}
function validarExperienciaR(experiencia: number): boolean {
    return !Number.isNaN(experiencia) && Number.isInteger(experiencia) && experiencia >= 0;
}
async function pergunta(): Promise<void>{
    console.log(" FICHA DO PERSONAGEM \n");

        const nomePersonagem: string = String(
            await perguntar ("Nome personagem: ")
        );

        const nivelAtual: number = Number(
            await perguntar ("Nível do personagem: ")
        );

        const experienciaAtual: number = Number(
            await perguntar("Experiencia do personagem: ")
        );

        const pontosVida: number = Number(
            await perguntar ("Pontos de vida do personagem: ")
        );

        const pontoForca: number = Number(
            await perguntar("Pontos de força do personagem: ")
        );

        const experienciaRecebida: number = Number(
            await perguntar ("Quanto de experiencia recebeu: ")
        );

        if(
            !validarNivel(nivelAtual) ||
            !validarExperienciaA(experienciaAtual)
        ){
            console.log(
                "\n Erro: os valores devem ser em números inteiros. "
            );
            leia.close();
            return;
        }
        if(
            !validarPontosV(pontosVida)   ||
            !validarPontosF(pontoForca)
        ) {
            console.log("\n Erro:os pontos não podem ser negativos!");
            leia.close();
            return;
        }
        if(
            !validarExperienciaR(experienciaRecebida)
        ){
            console.log("\n Erro:os pontos não podem ser negativos!");
            leia.close();
            return;
        }
        const niveis = experienciaRecebida / 100;

        const experienciaRestante = experienciaRecebida % 100;

        const novoNivel = nivelAtual + niveis;

        const novaVida = pontosVida + (niveis * 20);

        const novaForca = pontoForca + (niveis * 5);
        console.log("\n FICHA ATUALIZADA ");

    console.log("Nome:", nomePersonagem);
    console.log("Nivel:", novoNivel);
    console.log("Experiencia:", experienciaRestante);
    console.log("Pontos de vida:", novaVida);
    console.log("Pontos de força:", novaForca);
    console.log("Niveis conquistados:", niveis);

    leia.close();
}
    pergunta();