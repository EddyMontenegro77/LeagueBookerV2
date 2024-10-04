export class PlayerDTO {
    private constructor(
        public readonly userId: number,
        public readonly position: 'goalkeeper' | 'defender' | 'midfielder' | 'forward',
        public readonly nickname: string,
        public readonly shirtNumber: number,
        public readonly birthdate: Date,
        public readonly nationality: string,
    ) {}

    static create(object: { [key: string]: any }): [string?, PlayerDTO?] {
        const { userId, position, nickname, shirtNumber, birthdate, nationality } = object;

        if (!userId || typeof userId !== 'number' || userId <= 0) return ['Invalid userId'];
        if (!['goalkeeper', 'defender', 'midfielder', 'forward'].includes(position)) return ['Invalid position'];
        if (shirtNumber && (shirtNumber < 1 || shirtNumber > 99)) return ['Shirt number must be between 1 and 99'];


        return [undefined, new PlayerDTO(userId, position, nickname, shirtNumber,birthdate,nationality)];
    }
}
