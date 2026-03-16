import { Refresco } from "./Refresco";

export class RefrescoCopo extends Refresco {
    private _tamanho: number;

    constructor(id: number, base: string, gosto: string, sabor: string, tamanho: number) {
        super(id, base, gosto, sabor);
        this._tamanho = tamanho;
    }

    public get tamanho() {
        return this._tamanho;
    }

    public set tamanho(valor: number) {
        this._tamanho = valor;
    }

    public visualizar(): void {
        let nomeTamanho = "";
        let preco = 0;

        switch (this._tamanho) {
            case 1: nomeTamanho = "Pequeno";
                preco = 2.00;
                break;
            case 2: nomeTamanho = "Grande";
                preco = 5.00;
                break;
        }

        console.log(`\n\nItem #${this.id}          `);
        console.log("**********************************\n");
        console.log(`Refresco de ${this.base}`);
        console.log(`Que parece de ${this.gosto}`);
        console.log(`Mas tem gosto de ${this.sabor}`);
        console.log(`                                 `);
        console.log(`No copo ${nomeTamanho}`);
        console.log(`Pague ${preco.toFixed(2)} pratas\n`);

    }
}