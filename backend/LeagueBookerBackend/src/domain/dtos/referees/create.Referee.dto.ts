export class RefereeDTO {
    private constructor(
        public readonly userId: number,
        public readonly licenseNumber: string,
        public readonly yearsOfExperience: Date,
        public readonly refereeCategory: 'professional' | 'amateur' | 'youth',
        public readonly status: boolean, // Se supone que si esta disponible para chambear
        public readonly contactEmail: string,
        public readonly contactPhone: string,
        public readonly birthdate:Date,
        public readonly matchesRefereed: number,
    ) {}

    static create(object: { [key: string]: any }): [string?, RefereeDTO?] {
        const {userId,licenseNumber,yearsOfExperience,refereeCategory,status,contactEmail,contactPhone, birthdate,matchesRefereed} = object;

        if (typeof userId !== 'number' || userId <= 0) return ['Invalid user ID'];
        if (!licenseNumber) return ['Missing license number'];
        if (!['professional', 'amateur', 'youth'].includes(refereeCategory)) return ['Invalid referee category'];
        if (typeof status !== 'boolean') return ['Invalid status'];
        if (!contactEmail || !/\S+@\S+\.\S+/.test(contactEmail)) return ['Invalid contact email'];
        if (!contactPhone || contactPhone.length > 20) return ['Invalid contact phone'];

        return [undefined, new RefereeDTO(userId, licenseNumber, yearsOfExperience, refereeCategory, status, contactEmail, contactPhone,birthdate,matchesRefereed)];
    }
}
