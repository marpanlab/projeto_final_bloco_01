export abstract class Refresco {

    private _id!: number;
    private _base!: string;
    private _gosto!: string;
    private _sabor!: string;

    constructor(id: number, base: string, gosto: string, sabor: string) {
            this._id = id;
            this._base = base;
            this._gosto = gosto;
            this._sabor = sabor;
        }

    public get id() { 
        return this._id; 
    }

    public set id(valor: number) { 
        this._id = valor; 
    }

    public get base() {
        return this._base;
    }

    public set base(valor: string) {
        this._base = valor;
    }

    public get gosto() {
        return this._gosto;
    }

    public set gosto(valor: string) {
        this._gosto = valor;
    }

    public get sabor() {
        return this._sabor;
    }

    public set sabor(valor: string) {
        this._sabor = valor;
    }

    public visualizar(): void {
        console.log("\n\n**********************************");
        console.log("      COMPOSIÇÃO DO REFRESCO      ");
        console.log("                                  ");
        console.log(`É de ${this._base},`               );
        console.log(`Parece de ${this._gosto},`         );
        console.log(`e tem gosto de: ${this._sabor}.`    );
        console.log("**********************************\n\n");
    }
}