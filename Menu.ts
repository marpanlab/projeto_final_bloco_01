import rls from "readline-sync";
import { RefrescoCopo } from "./src/model/RefrescoCopo";
import { RefrescoController } from "./src/controller/RefrescoController";
import { validarMenu } from "./src/util/Exceptions";

export function main() {

    let opcao: number;
    let idContador: number = 1;

    const refrescoPedido = new RefrescoController();

    while (true) {

        console.log("\n*****************************************************");
        console.log("                                                     ");
        console.log("               TIENDA DEL CHAVO ONLINE               ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Monte seu Refresco                   ");
        console.log("            2 - Listar itens do meu pedido           ");
        console.log("            3 - Atualizar itens do meu pedido        ");
        console.log("            4 - Remover item do meu pedido           ");
        console.log("            0 - Finalizar pedido                     ");
        console.log("                                                     ");
        console.log("*****************************************************");

        opcao = validarMenu();

        if (opcao === 404) {
            continue;
        }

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
                if (base === 1) {
                    if (gosto === 1) { nomeGosto = "Tamarindo"; nomeSabor = "Groselha"; }
                    else { nomeGosto = "Groselha"; nomeSabor = "Tamarindo"; }
                } else if (base === 2) {
                    if (gosto === 1) { nomeGosto = "Limão"; nomeSabor = "Groselha"; }
                    else { nomeGosto = "Groselha"; nomeSabor = "Limão"; }
                } else if (base === 3) {
                    if (gosto === 1) { nomeGosto = "Limão"; nomeSabor = "Tamarindo"; }
                    else { nomeGosto = "Tamarindo"; nomeSabor = "Limão"; }
                }
                let tamanho: number;
                while (true) {
                    console.log("\nQual o tamanho do copo? (\n1 - Pequeno\n2 - Grande");
                    tamanho = rls.questionInt("Selecione a opcao de copo:  ");

                    if (tamanho === 1 || tamanho === 2) {
                        break;
                    } else {
                        console.log("\nEsse eu não tenho!\n\n Selecione:\n1 - Pequeno\n2 - Grande.");
                    }
                }
                const novoRefresco = new RefrescoCopo(idContador++, nomeBase, nomeGosto, nomeSabor, tamanho);
                refrescoPedido.cadastrar(novoRefresco);
                break;

            case 2:
                console.log("\n\nListar Todos os Refrescos\n\n");
                refrescoPedido.listar();
                break;

            case 3:
                try {
                    console.log("Atualizar o Refresco");
                    let refresco2 = new RefrescoCopo(0, "", "", "", 0);
                    refresco2.id = rls.questionInt("Digite o id do refresco que deseja atualizar: ");
                    let refrescoCriado = refrescoPedido.buscarPorId(refresco2.id);
                    if (refrescoCriado == null) {
                        console.log("\nPiii pipipipi: esse refresco ainda não foi adicionado.");
                        break;
                    }
                    let base: number;
                    while (true) {
                        console.log("Opções de Base:\n 1-Limão\n 2-Tamarindo\n 3-Groselha");
                        base = rls.questionInt("Escolha a nova base do refresco: ");
                        if (base >= 1 && base <= 3) 
                            break;
                        console.log("\nDá zero pra ele! Escolha apenas 1, 2 ou 3.");
                    }
                    console.log("\nMas que parece com:");
                    if (base === 1) console.log("1 - Tamarindo\n2 - Groselha");
                    else if (base === 2) console.log("1 - Limão\n2 - Groselha");
                    else if (base === 3) console.log("1 - Limão\n2 - Tamarindo");

                    let gosto: number;
                    while (true) {
                        gosto = rls.questionInt("Escolha o novo gosto que vai parecer: ");
                        if (gosto === 1 || gosto === 2) 
                            break;
                        console.log("Burrro, ninguém tem paciência comigo! Escolha apenas 1 ou 2.");
                    }
                    if (base === 1) {
                        refresco2.base = "Limão";
                        if (gosto === 1) { refresco2.gosto = "Tamarindo"; refresco2.sabor = "Groselha"; }
                        else { refresco2.gosto = "Groselha"; refresco2.sabor = "Tamarindo"; }
                    } else if (base === 2) {
                        refresco2.base = "Tamarindo";
                        if (gosto === 1) { refresco2.gosto = "Limão"; refresco2.sabor = "Groselha"; }
                        else { refresco2.gosto = "Groselha"; refresco2.sabor = "Limão"; }
                    } else if (base === 3) {
                        refresco2.base = "Groselha";
                        if (gosto === 1) { refresco2.gosto = "Limão"; refresco2.sabor = "Tamarindo"; }
                        else { refresco2.gosto = "Tamarindo"; refresco2.sabor = "Limão"; }
                    }
                    let tamanho: number;
                    while (true) {
                        console.log("\nNovo tamanho:\n1 - Pequeno\n2 - Grande");
                        tamanho = rls.questionInt("Selecione: ");
                        if (tamanho === 1 || tamanho === 2) {
                            refresco2.tamanho = tamanho;
                            break;
                        }
                        console.log("\nEsse eu não tenho!\n\n Selecione:\n1 - Pequeno\n2 - Grande.");
                    }
                    refrescoPedido.atualizar(refresco2);
                } catch (error) {
                    console.log("\nErro ao atualizar o item: " + error);
                }
                break;

            case 4:
                console.log("\nRemover Refresco do Pedido");
                let id: number = rls.questionInt("Digite o id do refresco que deseja remover: ");
                refrescoPedido.deletar(id);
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