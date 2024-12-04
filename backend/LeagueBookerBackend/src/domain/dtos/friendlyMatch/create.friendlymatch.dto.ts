export class CreateFriendlyMatchDTO {
    private constructor(
        public readonly team1: number,
        public readonly team2: number,
        public readonly matchDate: Date,
        public readonly matchTime: string,
        public readonly matchLocation: string,
        public readonly creator: number,
    ) {}

    static create(object: { [key: string]: any }): [string?, CreateFriendlyMatchDTO?] {
        const { team1,team2,matchDate,matchTime,matchLocation,creator} = object;
        
        var matchDateF
        if(team1===team2) return ['Teams have to be different']
        if(isNaN(Number(team1))) return ['Invalid Team 1'];
        const newTeam1 = Number(team1)
        if(isNaN(Number(team2))) return ['Invalid Team 2'];
        const newTeam2 = Number(team2)

        if(matchDate ){
             matchDateF = new Date(matchDate)
            if(matchDate.toString() === 'Invalid Date'){
                return ['Invalid Date']
            }
        }
        if(!matchTime) return ['Invalid matchtime']
        if(!matchLocation) return ['Invalid Location']


        return [undefined, new CreateFriendlyMatchDTO(newTeam1,newTeam2,matchDateF,matchTime,matchLocation,creator)];
    }
    }