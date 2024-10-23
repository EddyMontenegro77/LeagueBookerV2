import { CustomError, PlayerDTO } from "../../domain";
import connection from "../../data/mysql/mysql-database-connection";
import { ResultSetHeader } from "mysql2";


export class PlayerService{

    constructor(){}

    public async getPlayer(id:number){
        try { 
            const verifiedQuery = 'SELECT *,shirt_number as shirtNumber, goals_scored as goalsScored, yellow_cards as yellowCards, red_cards as redCards from players where user_id = ?' //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myPlayer = result[0][0]

            if(!myPlayer){
                throw CustomError.badRequest("ID Not found")
            }
            return {
                player: myPlayer
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }
    public async searchPlayer(id:string,category:string){
        try { 
            const verifiedQuery = `SELECT u.id, u.name, p.nickname 
                                    FROM users u 
                                    JOIN players p ON u.id = p.user_id 
                                    WHERE u.name LIKE CONCAT('%', ?, '%') 
                                    OR p.nickname LIKE CONCAT('%', ?, '%')
                                    and sex= ?;`


            if(category= "mixed"){
                const verifiedQuery = `SELECT u.id, u.name, p.nickname 
                FROM users u 
                JOIN players p ON u.id = p.user_id 
                WHERE u.name LIKE CONCAT('%', ?, '%') 
                OR p.nickname LIKE CONCAT('%', ?, '%')`
            }

            const verifiedValues = [id,id,category]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myPlayer = result[0]


            return {
                players: myPlayer
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

    public async getPlayers(){
        try { 
            const verifiedQuery = 'SELECT * from players' //TODO falta definir que se necesita en el front

                       
            const result = await connection.promise().query(verifiedQuery);
            const myPlayers = result[0]

            return {
                players: myPlayers
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }


    public async createPlayer(playerDTO: PlayerDTO){
        const { userId, position, nickname, shirtNumber, birthdate, nationality } = playerDTO;
     

        const verifiedQuery = 'SELECT id from users where id = ?'
        const verifiedValues = [userId]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);

        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("User invalid")
        }

        try {

            const query = 'INSERT INTO players (user_id, position, nickname, shirt_number, birthdate, nationality) VALUES (?, ?, ?, ?, ?, ?);';
            const values = [userId, position, nickname, shirtNumber, birthdate, nationality];
            const [result] = await connection.promise().query<ResultSetHeader>(query,values);
       
            const insertedID = result.insertId;

              

            return {
                status: `Player ${nickname} created sucesfully and id ${insertedID}`,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async updatePlayer(id:number,playerDTO: PlayerDTO){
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

    public async deletePlayer(id:number){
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