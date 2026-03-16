import { Refresco } from "../model/Refresco";
import { RefrescoRepository } from "../repository/RefrescoRepository";

export class RefrescoController implements RefrescoRepository {

    private listaRefrescos = new Array<Refresco>();
    public id: number = 0;

    public gerarId(): number {
        return ++this.id;
    }

    cadastrar(refresco: Refresco): void {
        this.listaRefrescos.push(refresco);
        console.log("\nRefresco adicionado ao seu pedido!");
    }

    listar(): void {
        if (this.listaRefrescos.length === 0) {
            console.log("\nAinda não escolheu nenhum refresco! Volta aqui cão arrependido!");
            return;
        }
        for (let refresco of this.listaRefrescos) {
            refresco.visualizar();
        }
    }

    atualizar(refresco: Refresco): void {

        let cont: number = 0;
        let encontrado: boolean = false;

        for (let indice of this.listaRefrescos) {

            if (indice.id == refresco.id) {
                this.listaRefrescos[cont] = refresco;
                console.log("\nO pedido foi atualizado com sucesso!");
                encontrado = true;
                break;
            }

            cont++;
        }

        if (encontrado == false) {
            console.log("\nErro: o item com ID " + refresco.id + " não existe no carrinho.");
        }
    }

    buscarPorId(id: number): Refresco | null {

        for (let refresco of this.listaRefrescos) {
            if (refresco.id === id) {
                return refresco;
            }
        }

        return null;
    }

    deletar(id: number): void {
        try {
            let cont: number = 0;
            let encontrado: boolean = false;

            for (let refresco of this.listaRefrescos) {
                if (refresco.id == id) {
                    this.listaRefrescos.splice(cont, 1);
                    console.log("\nPiii pi pi pi! O item foi removido do pedido!");
                    encontrado = true;
                    break;
                }
                cont++;
            }

            if (encontrado == false) {
                throw new Error("Toonto! Esse item não está no seu pedido");
            }

        } catch (error: any) {
            console.log(error.message);
        }
    }

    limparCarrinho(): void {
        this.listaRefrescos = [];
        console.log("\nCarrinho vazio!");
    }
}