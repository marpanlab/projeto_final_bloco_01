import rls from "readline-sync";

export function validarMenu(): number {

    try {

        let opcao = rls.questionInt("Entre com a opcao desejada: ");

        if (opcao < 0 || opcao > 4) {
            throw new Error("\nCulpa do Professor Linguiça! Não tem essa opcao. Tente de novo.");
        }
        return opcao;

    } catch (error) {

        if (error instanceof Error) {
            console.log(error.message);
        }
        return 404;
    }

}