export class FriendlyMatchForm {
  firstTeam: string;
  secondTeam: string;
  date: string;
  time: string;
  location: string;

  constructor(firstTeam:string, secondTeam:string, date:string, time:string, location:string) {
    this.firstTeam = firstTeam;
    this.secondTeam = secondTeam;
    this.date = date;
    this.time = time;
    this.location = location;
  }

}
