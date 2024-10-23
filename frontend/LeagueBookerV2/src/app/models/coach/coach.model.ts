export class CoachDTO {
    constructor(
        public readonly userId: number,
        public readonly start_Date: Date,
        public readonly coachingStyle: string,
        public readonly hierarchyLevel: 'head_coach' | 'assistant_coach',
        public readonly contactEmail: string,
        public readonly contactPhone: string
    ) {}
}
