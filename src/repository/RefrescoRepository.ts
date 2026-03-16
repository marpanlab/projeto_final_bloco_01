import { Refresco } from "../model/Refresco";

export interface RefrescoRepository {
    
    listar(): void;
    cadastrar(refresco: Refresco): void;
    atualizar(refresco: Refresco): void;
    deletar(id: number): void;

    limparCarrinho(): void;
}