import { regularExps } from "../../../config";

enum AuthProvider {
    'local',
    'google',

}

function isAuthProvider(value: string): value is string {
    return Object.keys(AuthProvider).includes(value);
}
export class RegisterUserDTO {

private constructor(
    public readonly name:string,
    public readonly email:string,
    public readonly password:string,
    public readonly confirmpassword:string,
    public readonly sex:string,
    public readonly image:string,
    public readonly auth_provider:string = 'local',
    public readonly verified:boolean = false
) {}


    static create(object:{ [key:string]:any }):[string?,RegisterUserDTO?]{
         const {name, email,password, confirmpassword, sex,image,auth_provider='local'} = object
        if(!name) return ['Missing name']
         if(!email) return ['Missing email']; 
         if(!regularExps.email.test(email)) return ['Email is not valid']
         if(!password || !confirmpassword) return ['Missing password']
         if(password.length <6) return ['Password too short']
         if(password !== confirmpassword) return ['Passwords do not match']
         if(!sex) return ['Missing sex']
         if(!image) return ['Missing image']

         if(!isAuthProvider(auth_provider)) return ['Invalid auth provider']
         // Name Email Password 2 Password Foto Sexo

         return[undefined,new RegisterUserDTO(name,email,password,confirmpassword,sex,image,)]

}
}
