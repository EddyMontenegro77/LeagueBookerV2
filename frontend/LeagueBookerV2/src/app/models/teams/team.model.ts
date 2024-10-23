export class TeamForm {
  name: string;
  acronym : string;

  category: string;
  ownerId : number
  file ?: File;
  constructor(name:string,acronym : string, category:string, logo: File | null,teamOwner:number)
  {
    this.name = name;
    this.category = category;
    this.file = logo ?? undefined
    this.ownerId = teamOwner
    this.acronym = acronym
  }


}
