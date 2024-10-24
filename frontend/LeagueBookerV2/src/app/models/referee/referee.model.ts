export class Referee {
    userId: number;
    licenseNumber: string;
    yearsOfExperience: Date;
    refereeCategory: string;
    status: boolean;
    contactEmail: string;
    contactPhone: string;
    birthdate:Date;
    matchesRefereed:number
  
    constructor(
      userId: number,
      licenseNumber: string,
      yearsOfExperience: Date,
      refereeCategory: string,
      status: boolean,
      contactEmail: string,
      contactPhone: string,
      birthdate: Date,
      matchesRefereed:number
    ) {
      this.userId = userId;
      this.licenseNumber = licenseNumber;
      this.yearsOfExperience = yearsOfExperience;
      this.refereeCategory = refereeCategory;
      this.status = status;
      this.contactEmail = contactEmail;
      this.contactPhone = contactPhone;
      this.birthdate = birthdate
      this.matchesRefereed=matchesRefereed
    }
  }
  