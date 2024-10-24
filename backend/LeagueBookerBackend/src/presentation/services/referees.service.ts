import { CustomError, PlayerDTO, RefereeDTO } from "../../domain";
import connection from "../../data/mysql/mysql-database-connection";
import { ResultSetHeader } from "mysql2";


export class RefereeService{

    constructor(){}

    public async getReferee(id:number){
        try { 
            const verifiedQuery = 'SELECT * from referees where user_id = ?' //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myReferee = result[0][0]

            if(!myReferee){
                throw CustomError.badRequest("ID Not found")
            }
            return {
                referee: myReferee
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

    public async getReferees(){
        try { 
            const verifiedQuery = 'SELECT * from referees' //TODO falta definir que se necesita en el front

                       
            const result = await connection.promise().query(verifiedQuery);
            const MyReferee = result[0]

            return {
                referees: MyReferee
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }


    public async createReferee(refereeDTO: RefereeDTO){
        const {userId,licenseNumber,yearsOfExperience,refereeCategory,status,contactEmail,contactPhone, birthdate,matchesRefereed} = refereeDTO;
     

        const verifiedQuery = 'SELECT id from users where id = ?'
        const verifiedValues = [userId]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);

        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("User invalid")
        }

        try {

            const query = 'INSERT INTO referees (user_id, license_number, start_date , matches_officiated, referee_category, status, contact_email, contact_phone,birthdate) VALUES (?, ?, ?, ?, ?, ?, ?,?,?);';
            const values = [userId,licenseNumber,yearsOfExperience,matchesRefereed,refereeCategory,status,contactEmail,contactPhone,birthdate];
            const [result] = await connection.promise().query<ResultSetHeader>(query,values);
              

            return {
                status: `Referee created sucesfully `,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async updateReferee(id:number,playerDTO: PlayerDTO){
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

    public async deleteReferee(id:number){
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