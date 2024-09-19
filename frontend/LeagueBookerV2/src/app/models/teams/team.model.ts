export class TeamForm {
  name: string;
  acronym : string;
  coachId : number;
  category: string;
  ownerId : number
  file ?: File;
  constructor(name:string,acronym : string, coach:number, category:string, logo: File | null,teamOwner:number)
  {
    this.name = name;
    this.coachId = coach;
    this.category = category;
    this.file = logo ?? undefined
    this.ownerId = teamOwner
    this.acronym = acronym
  }


}
