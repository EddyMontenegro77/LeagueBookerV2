export class CreateEliminationDTO {
    private constructor(
        public readonly idTeams: number[],
    ) {}

    static create(object: { [key: string]: any }): [string?, CreateEliminationDTO?] {
        const { idTeams } = object;
        const maxTeams = 4;
        if (!Array.isArray(idTeams)) return ['idTeams should be an array'];
        if (idTeams.length < maxTeams) return [`The array must have at least ${maxTeams} teams`];
        if (idTeams.length % 2 !== 0) return ['The number of teams must be even'];
        if (!idTeams.every(id => typeof id === 'number' && id > 0)) return ['All team IDs must be positive numbers'];

        return [undefined, new CreateEliminationDTO(idTeams)];
    }
}