

import { JwtAdapter, bcryptAdapter, envs } from "../../config";
import connection from "../../data/mysql/mysql-database-connection";

import { CustomError, RegisterUserDTO,LoginUserDTO } from "../../domain";
import { EmailService } from "./email.service";
import { ResultSetHeader } from 'mysql2';



export class AuthService{

    constructor(private readonly emailService : EmailService,){}

    public async registerUser(registerDTO:RegisterUserDTO) { 
       
        const { name, email, password, sex, filename, auth_provider } = registerDTO;
     

        const verifiedQuery = 'SELECT email from users where email = ?'
        const verifiedValues = [email]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);

        if(verifiedUser[0][0]){
            throw CustomError.badRequest("Email already exist")
        }


        try {

            const newpassword = bcryptAdapter.hash(registerDTO.password)
           // console.log(registerDTO)
            const query = 'INSERT INTO users (name, email, password_hash, sex, image, auth_provider, verified) VALUES (?, ?, ?, ?, ?, ?, ?)';
            const values = [name, email, newpassword, sex, filename, auth_provider, false];
            const [result] = await connection.promise().query<ResultSetHeader>(query,values);
       
            const insertedID = result.insertId;

              const token = await JwtAdapter.generateToken({insertedID})
              
              await this.sendEmailValidationLink(email,insertedID)

            return {
                user: `User ${email} created succesfully`,
                token
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }



        

        //TODO cambiar el usermodel.findone por un select * from ?
        // const existUser = await UserModel.findOne({email: registerDTO.email})
        // if(existUser) throw CustomError.badRequest('Email already exist')
        // try {
        //     const newUser = new UserModel(registerDTO);
        //     newUser.password = bcryptAdapter.hash(registerDTO.password)

        //     await newUser.save()

        //     await this.sendEmailValidationLink(newUser.email)

        //     const token = await JwtAdapter.generateToken({id: newUser.id})
        // if(!token) throw CustomError.internalServer('Error while creating JWT')
        //     const {password, ...userEntity } = UserEntity.fromObject(newUser)
        //     return {
        //         user: userEntity,
        //         token,
        //     }

        // } catch (error) {
        //     throw CustomError.internalServer(`${error}`)
        // }

    }

    public async loginUser(loginUserDTO:LoginUserDTO){
        const {  email, password } = loginUserDTO;
        const verifiedQuery = 'SELECT id,password_hash from users where email = ?'
        const verifiedValues = [email]

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);


        if(!verifiedUser[0][0]){
           throw CustomError.badRequest("Invalid credentials")
       }
        const passFromDB = verifiedUser[0][0].password_hash
        const userId = verifiedUser[0][0].id


        const isMatching = bcryptAdapter.compare(password,passFromDB)
        if(!isMatching) throw CustomError.badRequest('Invalid credentials')

        const token = await JwtAdapter.generateToken({userId})
        if(!token) throw CustomError.internalServer('Error while creating JWT')
        
         return {
            token
         }


        // const existUser = await UserModel.findOne({email: loginUserDTO.email})
        // if(!existUser) throw CustomError.badRequest('Email not exist')
       
        // const isMatching = bcryptAdapter.compare(loginUserDTO.password,existUser.password)
        // if(!isMatching) throw CustomError.badRequest('Password is not valid')

        // const {password, ...userEntity} = UserEntity.fromObject(existUser)

        // const token = await JwtAdapter.generateToken({id: existUser.id})
        // if(!token) throw CustomError.internalServer('Error while creating JWT')


        // return {
        //     user:{
        //        userEntity,
        //     },
        //     token
        // }

    }

    private sendEmailValidationLink = async(email:string,id:number ) =>{
        const token = await JwtAdapter.generateToken({id},'15m')
        if(!token) throw CustomError.internalServer('Error creating token')

        const link = `${envs.WEBSERVICE_URL}/auth/validate-email/${token}`

        const html =  `
        <div style="font-family: Arial, sans-serif; color: #333;">
            <h1 style="color: #2D87F0;">Welcome to League Booker, ${email}!</h1>
            <p>Thank you for joining League Booker. To complete your registration, please validate your email address.</p>
            <p>Click on the link below to validate your email:</p>
            <a href="${link}" style="display: inline-block; padding: 10px 20px; margin: 10px 0; color: white; background-color: #2D87F0; text-decoration: none; border-radius: 5px;">Validate your email</a>
            <p>If you didn’t sign up for League Booker, please ignore this email.</p>
            <p>Best Regards,</p>
            <p><strong>League Booker Team</strong></p>
        </div>
      `;
        const options = {
            to:email,
            subject: 'Validate your email',
            htmlBody : html
        }

        const isSent = await this.emailService.sendEmail(options)

        if(!isSent) throw CustomError.internalServer('Error Sending email')
    }

    public validateEmail = async(token:string) => {

        const payload = await JwtAdapter.validateToken(token);
        if (!payload) throw CustomError.unAuthorized('Invalid token');
        console.log(payload)

         const { id} = payload as { id: number };
         console.log(id)
         if ( !id ) throw CustomError.internalServer('Id not in token');

         const verifiedQuery = 'SELECT id from users where id = ?'
         const verifiedValues = [id]
         
 
         const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);
        
         if(!verifiedUser[0][0]){
            throw CustomError.badRequest("ID not exists")
        }
        
        const query = "UPDATE users SET verified = '1' WHERE id = ?"
        const values = [ id];
        const newUser = await connection.promise().query(query,values);
        console.log(newUser[0])
    

        return true
        // const user = await UserModel.findOne({ email });
        // if ( !user ) throw CustomError.internalServer('Email not exists');

        // user.emailValidated = true;
        // await user.save();

        // return true;
      }

      public async populate(){
        const users:any = [
            "sommer@leaguebooker.com",
            "denzel@leaguebooker.com",
            "dimarco@leaguebooker.com",
            "barella@leaguebooker.com",
            "lautaro@leaguebooker.com",
            "becker@leaguebooker.com",
            "virgil@leaguebooker.com",
            "kobel@leaguebooker.com",
            "cuoto@leaguebooker.com",
            "emre@leaguebooker.com",
            "pascal@leaguebooker.com",
            "donyell@leaguebooker.com",
            "chiesa@leaguebooker.com",
            "ldiaz@leaguebooker.com",
            "salah@leaguebooker.com",
            "raya@leaguebooker.com",
            "timber@leaguebooker.com",
            "mikel@leaguebooker.com",
            "bukayo@leaguebooker.com",
            "ferdinand@leaguebooker.com",
            "dibu@leaguebooker.com",
            "pautorres@leaguebooker.com",
            "patterson@leaguebooker.com",
            "kobei@leaguebooker.com",
            "jhonduran@leaguebooker.com"
        ];
    
        const password = "123456789";
        const sex = "male";
    
        for (const email of users) {
            const name = email.split("@")[0]; // Extraemos el nombre del correo.
            const filename = `default.png`; // Generamos un nombre de archivo basado en el nombre.
    
            const user:any = {
                name,
                email,
                password,
                sex,
                filename,
                auth_provider: "local",
            };
    
            try {
                await this.registerUser(user);
                console.log(`User ${email} created successfully.`);
            } catch (error) {
                console.error(`Failed to create user ${email}: ${error.message}`);
            }
        }


      
    }
}