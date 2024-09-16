export class TeamForm {
  name: string;
  coach : string;
  category: string;
  logo ?: File;

  constructor(name:string, coach:string, category:string, logo: File | null)
  {
    this.name = name;
    this.coach = coach;
    this.category = category;
    this.logo = logo ?? undefined
  }


}
