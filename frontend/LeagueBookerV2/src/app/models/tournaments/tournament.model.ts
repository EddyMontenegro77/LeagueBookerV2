export class TournamentForm {
  name: string;
  // Cambiar según que se vaya a enviar
  owner : string;
  type: string;
  category: string;
  startDate: string;
  location: string;
  logo ?: File;

  constructor(name:string, owner:string, type:string, category:string, startDate:string, location:string, logo: File | null)
  {
    this.name = name;
    this.owner = owner;
    this.type = type;
    this.category = category;
    this.startDate = startDate
    this.location = location;
    this.logo = logo ?? undefined
  }
}
