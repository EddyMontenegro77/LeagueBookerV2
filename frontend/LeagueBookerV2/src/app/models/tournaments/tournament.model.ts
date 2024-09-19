export class TournamentForm {
  name: string;
  // Cambiar según que se vaya a enviar
  ownerId : number;
  type: string;
  category: string;
  startDate: string;
  location: string;
  file ?: File;

  constructor(name:string, owner:number, type:string, category:string, startDate:string, location:string, logo: File | null)
  {
    this.name = name;
    this.ownerId = owner;
    this.type = type;
    this.category = category;
    this.startDate = startDate
    this.location = location;
    this.file = logo ?? undefined
  }
}
