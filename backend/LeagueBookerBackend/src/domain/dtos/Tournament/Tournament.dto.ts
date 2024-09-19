export class TournamentDTO {
    private constructor(
        public readonly name: string,
        public readonly ownerId: number,
        public readonly type: 'elimination' | 'league',
        public readonly category: 'male' | 'female' | 'mixed',
        public readonly startDate: Date,
        public readonly location: string,
        public readonly endDate?: Date,
        public readonly logoUrl?: string,
        public readonly winnerId?: number
    ) {}
    //TODO: arreglar en el ingreso con winner id = 0 o null hacer un nuevo dto?
    static create(object: { [key: string]: any }): [string?, TournamentDTO?] {
        const {name,ownerId,type,category,startDate,endDate,location,logoUrl, winnerId } = object;

        let newStartDate = startDate;   
        let newEndDate = endDate
        let newWinnerId 
        let newOwnerId 
        if (!name) return ['Missing name'];
        if (name.length < 3) return ['Name must be at least 3 characters'];
        if(isNaN(Number(ownerId))) return ['Invalid ownerId'];
        newOwnerId = Number(ownerId)
      //  if (typeof ownerId !== 'number' || ownerId <= 0) return ['Invalid ownerId'];

        if (!['elimination', 'league'].includes(type)) return ['Invalid type'];
        if (!['male', 'female','mixed'].includes(category)) return ['Invalid Category'];

        if(startDate ){
            newStartDate = new Date(startDate)
            if(newStartDate.toString() === 'Invalid Date'){
                return ['Invalid startDate',undefined]
            }
        }

        if(endDate ){
            newEndDate = new Date(endDate)
            if(newEndDate.toString() === 'Invalid Date'){
                return ['Invalid endDate',undefined]
            }
        }



        if (!location) return ['Missing location'];
        if (logoUrl && typeof logoUrl !== 'string') return ['Invalid logoUrl'];

       /* if(isNaN(Number(winnerId))) return ['Invalid winnerId'];
        newWinnerId = Number(winnerId)*/
       // if (winnerId  && (typeof winnerId !== 'number' || winnerId <= 0)) return ['Invalid winnerId'];

        return [undefined, new TournamentDTO(name, newOwnerId, type, category,startDate, location,endDate, logoUrl, newWinnerId)];
    }
}
