export class RegisterForm {
  name: string;
  email: string;
  password: string;
  pfp?: File
  sex: string;
  isGoogleUser: boolean;

  constructor(name:string, email:string, password: string, pfp: File | null, sex:string, isGoogleUser:boolean){
    this.name = name;
    this.email = email;
    this.password = password;
    this.pfp = pfp ?? undefined;
    this.sex = sex;
    this.isGoogleUser = isGoogleUser;
  }
}
