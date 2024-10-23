export class PlayerDTO {
    constructor(
      public readonly userId: number,
      public readonly position: 'goalkeeper' | 'defender' | 'midfielder' | 'forward',
      public readonly nickname: string,
      public readonly shirtNumber: number,
      public readonly birthdate: Date,
      public readonly nationality: string
    ) {}
  }
  