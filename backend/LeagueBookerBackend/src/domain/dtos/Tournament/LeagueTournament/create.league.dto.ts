export class CreateLeaguenDTO {
    private constructor(
        public readonly tournament_id:number,
        public readonly idTeams: number[],
        public readonly isDoubleRound: boolean
    ) {}

    static create(object: { [key: string]: any }): [string?, CreateLeaguenDTO?] {
        const {tournament_id, idTeams,isDoubleRound} = object;
        const maxTeams = 4;

        if(isNaN(Number(tournament_id))) return ['Invalid Tournament ID'];
        if (!Array.isArray(idTeams)) return ['idTeams should be an array'];
        if (idTeams.length < maxTeams) return [`The array must have at least ${maxTeams} teams`];
        if (idTeams.length % 2 !== 0) return ['The number of teams must be even'];
        if (!idTeams.every(id => typeof id === 'number' && id > 0)) return ['All team IDs must be positive numbers'];
        if (typeof isDoubleRound !== 'boolean') return ['isDoubleRound must be a boolean'];


        return [undefined, new CreateLeaguenDTO(tournament_id,idTeams,isDoubleRound)];
    }
}