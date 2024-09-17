export class User {
  id: number;
  email: string;
  name: string;
  sex: string;
  image?: File;
  authProvider: string;
  verified: number;

  constructor(id:number, email:string, name:string, sex:string, image:File, authProvider:string, verified:number) {
    this.id = id;
    this.email = email;
    this.name = name;
    this.sex = sex;
    this.image = image ?? undefined;
    this.authProvider = authProvider;
    this.verified = verified;
  }

}
