import * as redline from "readline";

const leia = redline.createInterface({
       input: process.stdin,
        output: process.stdout
})

function perguntar (perguntar: string): Promise <string> {
return new Promise ((resolve) =>{
    leia.question(perguntar, (resposta: string) =>{
        resolve(resposta);
    });
});
}

function validarQuantidade(quantidade: number): boolean{
    return(
        !Number.isNaN(quantidade)&&
        Number.isInteger(quantidade)&&
        quantidade>=0
    );
}

function validarPreco(preco: number):boolean{
return !Number.isNaN(preco)&& preco >=0;
}
function calcularSubtotal(
    quantidade: number,
    precoUnitario: number
): number{
return quantidade * precoUnitario;
}

function calcularTotal(
    totalLanches: number,
    totalBebidas: number
): number {
    return totalLanches + totalBebidas;
}

function calcularValorPorPessoa(
    valorTotal: number,
    quantidadePessoas: number
): number {
    return valorTotal / quantidadePessoas;
}

function formatarDinheiro(valor: number): string{
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

async function executar(): Promise<void> {
    console.log("=== PEDIDO DA TURMA ===\n");

        const quantidadeLanches: number = Number(
        await perguntar("Quantidade de lanches: ")
        );

        const precoLanches: number = Number(
            await perguntar("Preço de cada lanche: R$ ")
        );

        const quantidadeBebidas: number = Number(
            await perguntar("Quantidade de bebidas: ")
        );

        const precoBebidas: number = Number(
            await perguntar ("Preço de cada bebida: R$")
        );
        
         const quantidadePessoas: number = Number(
            await perguntar ("Quantidade de pessoas: ")
        );

        if(
            !validarQuantidade(quantidadeLanches) ||
             !validarQuantidade(quantidadeBebidas) 
        ) {
            console.log(
                "\nErro: as quantidades devem ser números inteiros, não negativos!"
            );
            leia.close();
            return;
        }
        if(
            !validarPreco(precoLanches)   ||
            !validarPreco(precoBebidas)
        ) {
            console.log("\n Erro:os preços não podem ser negativos!");
            leia.close();
            return;
        }

        if(
            !Number.isInteger(quantidadePessoas)  ||
            quantidadePessoas <=0
        ){
        
            console.log(
                ("\n Erro:a quantidade de pessoas deve ser maior que zero!")
            );
            leia.close();
            return;
        }

        const totalLanches: number = calcularSubtotal(
           quantidadeBebidas,
           precoBebidas
        );

        const totalBebidas: number = calcularSubtotal(
               quantidadeBebidas,
           precoBebidas
        );
        const totalPedidos: number = calcularTotal(
            totalLanches,
            totalBebidas
        );
        const valorPorPessoa: number = calcularValorPorPessoa(
            totalPedidos,
            quantidadePessoas
        );
    console.log("\n ====RESUMO DO PEDIDO ====");
    console.log(
        `Total dos lanches: ${formatarDinheiro(totalLanches)}`
    );
    console.log(
        `Total das bebidas: ${formatarDinheiro(totalBebidas)}`
    );
    console.log(
        `Valor total: ${formatarDinheiro(totalPedidos)}`
    );
    console.log(
        `Cada pessoa pagará: ${formatarDinheiro(valorPorPessoa)}`
    );

    leia.close();
    }

    executar();