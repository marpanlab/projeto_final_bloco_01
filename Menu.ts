import rls from "readline-sync";
import { Refresco } from "./src/model/Refresco";
import { RefrescoCopo } from "./src/model/RefrescoCopo";

export function main() {

    let opcao: number;

    const refrescoCopo: RefrescoCopo = new RefrescoCopo(1,"limao","limao","limao",2);
    refrescoCopo.visualizar();

    while (true) {

        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("               TIENDA DEL CHAVO ONLINE               ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Monte seu Refresco                   ");
        console.log("            2 - Listar meu pedido                    ");
        console.log("            3 - Atualizar meu pedido                 ");
        console.log("            4 - Limpar meu pedido                    ");
        console.log("            0 - Finalizar pedido                     ");
        console.log("                                                     ");
        console.log("*****************************************************");

        console.log("Entre com a opção desejada: ");
        opcao = rls.questionInt("");

        if (opcao == 0) {
            saida();
            process.exit(0);
        }

        switch (opcao) {
case 1:
    console.log("\nMonte Seu Refresco:");

    let base: number;
        while (true) {
            console.log("Tem de:\n 1-Limão\n 2-Tamarindo\n 3-Groselha");
            base = rls.questionInt("Escolha a base do refresco: ");

            if (base >= 1 && base <= 3) {
                break;
            } else {
                console.log("\nDá zero pra ele! Escolha apenas 1, 2 ou 3.");
            }
        }



    console.log("\nMas que parece com:");
    if (base === 1) { 
        console.log("1 - Tamarindo\n2 - Groselha");
    } else if (base === 2) { 
        console.log("1 - Limão\n2 - Groselha");
    } else if (base === 3) { 
        console.log("1 - Limão\n2 - Tamarindo");
    }
    

    let gosto: number;

    while (true) {
        gosto = rls.questionInt("Escolha a opcao que a sabor da base parece: ");

        if (gosto === 1 || gosto === 2) {
            break;
        } else {
            console.log("Burrro, ninguém tem paciência comigo! Escolha apenas 1 ou 2.");
        }
    }

    let sabor: number = 0;

    if (base === 1) {
        if (gosto === 2) sabor = 3;
        else sabor = 2;
    } else if (base === 2) {
        if (gosto === 1) sabor = 3;
        else sabor = 1;
    } else if (base === 3) {
        if (gosto === 1) sabor = 2;
        else sabor = 1;
    }

    let nomeBase = "", nomeGosto = "", nomeSabor = "";

    if (base === 1) nomeBase = "Limão";
    else if (base === 2) nomeBase = "Tamarindo";
    else nomeBase = "Groselha";

    if (gosto === 1) nomeGosto = "Limão";
    else if (gosto === 2) nomeGosto = "Tamarindo";
    else nomeGosto = "Groselha";

    if (sabor === 1) nomeSabor = "Limão";
    else if (sabor === 2) nomeSabor = "Tamarindo";
    else nomeSabor = "Groselha";


    let tamanho: number;
    while (true) {
        console.log("\nQual o tamanho do copo? (\n1 - Pequeno\n2 - Grande");
        tamanho = rls.questionInt("Selecione a opcao de copo:  ");

        if (tamanho === 1 || tamanho === 2) {
            break; //
        } else {
            console.log("\nEsse eu não tenho!\n\n Selecione:\n1 - Pequeno\n2 - Grande.");
        }

        
    }

        const novoRefresco = new RefrescoCopo(1, nomeBase, nomeGosto, nomeSabor, tamanho);


    
    console.log("\nRefresco montado!");
    novoRefresco.visualizar();

    break;
            case 2:
                console.log("\n\nListar Todos os Refrescos\n\n");

                break;
            case 3:
                console.log("\n\nAtualizar Refrescos\n\n");

                break;
            case 4:
                console.log("\n\nRemover Refrescos\n\n");

                break;
        }

    }

}

    export function saida(): void {
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                   Isso Isso Isso!                   ");
        console.log("              Toma aqui o seu refresco!              ");
        console.log("   É bom acompanhado de um sanduíche de presunto!    ");
        console.log("                                                     ");
        console.log("*****************************************************");
    }

main();