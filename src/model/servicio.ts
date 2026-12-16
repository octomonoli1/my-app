export class Servicio {

    constructor(
        private _id: number, 
        private _titulo: string, 
        private _descripcion: string
    ){}

    get id(): number { return this._id; }
    set id(value: number) { this._id = value; }

    get titulo(): string { return this._titulo; }
    set titulo(value: string) { this._titulo = value; }

    get descripcion(): string { return this._descripcion; }
    set descripcion(value: string) { this._descripcion = value; }

}
