export class stageForm {
  id_tournament: number
  name: string

  constructor(tournamentId: number, name:string)
  {
    this.id_tournament = tournamentId
    this.name = name
  }
}
