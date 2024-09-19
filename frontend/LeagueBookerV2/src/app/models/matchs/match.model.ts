export class MatchForm {
  tournament: string;
  stageId: number;
  firstTeam: string;
  secondTeam: string;
  date: string;
  time: string;
  location: string;

  constructor(tournament:string, stageId:number, firstTeam:string, secondTeam:string, date:string, time:string, location:string) {
    this.tournament = tournament;
    this.stageId = stageId;
    this.firstTeam = firstTeam;
    this.secondTeam = secondTeam;
    this.date = date;
    this.time = time;
    this.location = location;
  }

}
