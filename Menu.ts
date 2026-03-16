import rls from "readline-sync";

export function main() {

    let opcao: number;

    while (true) {

        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("               TIENDA DEL CHAVO ONLINE               ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Cadastrar Refresco                   ");
        console.log("            2 - Listar Todos os Refrescos            ");
        console.log("            3 - Atualizar Refrescos                  ");
        console.log("            4 - Remover Refrescos                    ");
        console.log("            0 - Sair                                 ");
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
                console.log("\n\nCadastrar Refresco\n\n");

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
        console.log("    Ecommerce do Chaves desenvolvido por: Marlon     ");
        console.log("                                                     ");
        console.log("    Isso Isso Isso! Ninguém tem paciência comigo!    ");
        console.log("*****************************************************");
    }

main();