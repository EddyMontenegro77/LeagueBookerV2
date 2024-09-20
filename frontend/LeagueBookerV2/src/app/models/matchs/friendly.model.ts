export class FriendlyMatchForm {
  team1: string;
  team2: string;
  matchDate: string;
  matchTime: string;
  matchLocation: string;

  constructor(firstTeam:string, secondTeam:string, date:string, time:string, location:string) {
    this.team1 = firstTeam;
    this.team2 = secondTeam;
    this.matchDate = date;
    this.matchTime = time;
    this.matchLocation = location;
  }

}
