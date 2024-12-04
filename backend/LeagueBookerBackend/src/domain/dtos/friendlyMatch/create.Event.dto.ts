export class FriendlyMatchEventDTO {
    private constructor(
        public readonly matchId: number,
        public readonly teamId: number | null,
        public readonly playerId: number,
        public readonly eventType: 'goal' | 'yellow card' | 'red card' | 'free kick' | 'corner' | 'foul' | 'offside' | 'substitution',
        public readonly minute: number
    ) {}

    static create(object: { [key: string]: any }): [string?, FriendlyMatchEventDTO?] {
        console.log(object)
        const { matchId, teamId, playerId, eventType, minute } = object;

        if (!matchId) return ['Missing matchId'];
        if (!playerId) return ['Missing playerId'];
        if (!eventType || !['goal', 'yellow card', 'red card', 'free kick', 'corner', 'foul', 'offside', 'substitution'].includes(eventType)) 
            return ['Invalid eventType'];
        if (!minute || typeof minute !== 'number') return ['Invalid minute'];

        return [undefined, new FriendlyMatchEventDTO(matchId, teamId || null, playerId, eventType, minute)];
    }
}
