export class StageDTO {
    private constructor(
        public readonly name: string,
        public readonly id_tournament: number

    ) {}
    //TODO: arreglar en el ingreso con winner id = 0 o null hacer un nuevo dto?
    static create(object: { [key: string]: any }): [string?, StageDTO?] {
        const {name,id_tournament } = object;
        if(!name) return ['Missing Name']

        if(isNaN(Number(id_tournament))) return ['Invalid ownerId'];
        const newId_tournament = Number(id_tournament)

        return [undefined, new StageDTO(name,newId_tournament)];
    }
}
