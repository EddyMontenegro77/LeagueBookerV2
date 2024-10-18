export class UserProfile {
  email: string;
  name: string;
  sex: string;
  image: string;

  constructor(email: string, name: string, sex: string, image: string) {
    this.email = email;
    this.name = name;
    this.sex = sex;
    this.image = image;
  }
}
