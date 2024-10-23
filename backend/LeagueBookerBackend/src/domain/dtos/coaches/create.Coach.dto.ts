export class CoachDTO {
    private constructor(
        public readonly userId: number,
        public readonly start_date: Date,
        public readonly coachingStyle: string,
        public readonly hierarchyLevel: 'head_coach' | 'assistant_coach',
        public readonly contactEmail: string,
        public readonly contactPhone: string
    ) {}

    static create(object: { [key: string]: any }): [string?, CoachDTO?] {
        const {userId,start_date,coachingStyle,hierarchyLevel,contactEmail,contactPhone} = object;

        if (typeof userId !== 'number' || userId <= 0) return ['Invalid user ID'];
        if (!coachingStyle) return ['Missing coaching style'];
        if (!['head_coach', 'assistant_coach'].includes(hierarchyLevel)) return ['Invalid hierarchy level'];
        if (!contactEmail || !/\S+@\S+\.\S+/.test(contactEmail)) return ['Invalid contact email'];
        if (!contactPhone || contactPhone.length > 20) return ['Invalid contact phone']; // Asumire que solo guate?

        return [undefined, new CoachDTO(userId, start_date, coachingStyle, hierarchyLevel, contactEmail, contactPhone)];
    }
}
