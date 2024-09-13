export class RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmpassword: string;
  file?: File
  sex: string;
  isGoogleUser: boolean;

  constructor(name:string, email:string, password: string, confirmpassword:string ,pfp: File | null, sex:string, isGoogleUser:boolean){
    this.name = name;
    this.email = email;
    this.password = password;
    this.confirmpassword = confirmpassword;
    this.file = pfp ?? undefined;
    this.sex = sex;
    this.isGoogleUser = isGoogleUser;
  }
}
