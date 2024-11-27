export class CoachDTO {
    constructor(
        public readonly userId: number,
        public readonly start_Date: Date,
        public readonly coachingStyle: string,
        public readonly hierarchyLevel: 'head coach' | 'assistant coach',
        public readonly contactEmail: string,
        public readonly contactPhone: string
    ) {}
}
