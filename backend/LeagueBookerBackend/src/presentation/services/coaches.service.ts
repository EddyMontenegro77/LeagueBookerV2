import { CoachDTO, CustomError, PlayerDTO } from "../../domain";
import connection from "../../data/mysql/mysql-database-connection";
import { ResultSetHeader } from "mysql2";


export class CoachService{

    constructor(){}

    public async getCoach(id:number){
        try { 
            const verifiedQuery = 'SELECT * from coaches where user_id = ?' //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myCoach = result[0][0]

            if(!myCoach){
                throw CustomError.badRequest("ID Not found")
            }
            return {
                coach: myCoach
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

    public async searchCoach(id:string){
        try { 
            const verifiedQuery = `SELECT 
                                        u.id,
                                        u.name AS name
                                    FROM 
                                        coaches c 
                                    JOIN 
                                        users u ON c.user_id = u.id 
                                    WHERE 
                                        u.name LIKE CONCAT('%', ?, '%');` //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myCoach = result[0]


            return {
                coaches: myCoach
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

    public async getCoaches(){
        try { 
            const verifiedQuery = 'SELECT * from coaches' //TODO falta definir que se necesita en el front

                       
            const result = await connection.promise().query(verifiedQuery);
            const myPlayers = result[0]

            return {
                coaches: myPlayers
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }


    public async createCoach(coachDTO: CoachDTO){
        const {userId,yearsOfExperience,coachingStyle,hierarchyLevel,contactEmail,contactPhone} = coachDTO;

     

        const verifiedQuery = 'SELECT id from users where id = ?'
        const verifiedValues = [userId]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);

        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("User invalid")
        }

        try {

            const query = 'INSERT INTO coaches (user_id, years_of_experience, coaching_style, hierarchy_level, contact_email, contact_phone) VALUES (?, ?, ?, ?, ?, ?);';
            const values = [userId,yearsOfExperience,coachingStyle,hierarchyLevel,contactEmail,contactPhone];
            const [result] = await connection.promise().query<ResultSetHeader>(query,values);
       
            const insertedID = result.insertId;

              

            return {
                status: `Coach created sucesfully`,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async updateCoach(id:number,playerDTO: PlayerDTO){
    /*  const verifiedQuery = 'SELECT id from notices where id = ?'
        const verifiedValues = [id]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);
        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Invalid ID")
        }
        try {
            const { userId, position, nickname, shirtNumber, birthdate, nationality } = playerDTO;
            const query = 'UPDATE notices SET title = ?, description = ?, image_url = ?, creator = ?, is_featured = ? WHERE id = ?';
            const values = [userId, position, nickname, shirtNumber, birthdate, nationality,id];
            await connection.promise().query<ResultSetHeader>(query,values);
            
            return {
                status: `New #${id} updated sucesfully `,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
        */
    }

    public async deleteCoach(id:number){
    /*    const verifiedQuery = 'SELECT id from players where id = ?'
        const verifiedValues = [id]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);
        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Invalid ID")
        }
        try {
            const query = 'DELETE FROM notices WHERE id = ?';
            const values = [id];
            await connection.promise().query<ResultSetHeader>(query,values);
            return {
                status: `New #${id} deleted sucesfully `,
            }
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
*/ 
    }   
  
}