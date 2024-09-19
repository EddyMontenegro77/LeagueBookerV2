export class TeamDTO {
    private constructor(
        public readonly name: string,
        public readonly acronym: string,       
        public readonly ownerId: number,
        public readonly coachId: number,

        public readonly category: 'male' | 'female' | 'mixed',
        public readonly logoUrl?: string
    ) {}

    static create(object: { [key: string]: any }): [string?, TeamDTO?] {
        const { name, acronym, ownerId, coachId, category, logoUrl } = object;

        let newOwnerId
        let newCoachId
        if (!name) return ['Missing name'];
        if (name.length < 3) return ['Name must be at least 3 characters'];
        if (!acronym) return ['Missing acronym'];
        if (acronym.length > 10) return ['Acronym must not exceed 10 characters'];
        if(isNaN(Number(ownerId))) return ['Invalid ownerId'];
        newOwnerId = Number(ownerId)
        if(isNaN(Number(coachId))) return ['Invalid coachId'];
        newCoachId = Number(coachId)

       // if (typeof ownerId !== 'number' || ownerId <= 0) return ['Invalid ownerId'];
        //if (typeof coachId !== 'number' || coachId <= 0) return ['Invalid coachId'];

        if (!['male', 'female', 'mixed'].includes(category)) return ['Invalid category'];

        return [undefined, new TeamDTO(name, acronym, newOwnerId, newCoachId, category, logoUrl)];
    }
}