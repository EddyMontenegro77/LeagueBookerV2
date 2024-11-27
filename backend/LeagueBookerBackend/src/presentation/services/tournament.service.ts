import { CustomError, NewDTO, TournamentDTO } from "../../domain";
import connection from "../../data/mysql/mysql-database-connection";
import { ResultSetHeader } from "mysql2";


export class TournamentService{

    constructor(){}

    public async getTournament(id:number){
        try { 
            const verifiedQuery = 'select t.name as Tname, t.type, t.category, t.start_date,t.end_date,t.location,t.logo_url, t.winner_id, u.name as Oname,t.owner_id from tournaments as t,users as u where t.id = ? and u.id = owner_id;' //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myTournament = result[0][0]

            if(!myTournament){
                throw CustomError.badRequest("ID Not found")
            }
            return {
                tournament: myTournament
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }
    public async searchTournaments(search:string){
        try { 
            const verifiedQuery = `SELECT * FROM tournaments WHERE name LIKE CONCAT('%', ?, '%');` //TODO falta definir que se necesita en el front
            const verifiedValues = [search]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myTournament = result[0]

            if(!myTournament){
                throw CustomError.badRequest("ID Not found")
            }
            return {
                tournaments: myTournament
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

    public async getTournaments(){
        try { 
            const verifiedQuery = 'SELECT * from tournaments' //TODO falta definir que se necesita en el front

                       
            const result = await connection.promise().query(verifiedQuery);
            const myTournaments = result[0]

            return {
                tournaments: myTournaments
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }

    public async createTournament(tournamentDTO: TournamentDTO){
        const {name,ownerId,type,category,startDate,endDate,location,logoUrl,winnerId} = tournamentDTO;
     
        console.log(tournamentDTO)
        
        const verifiedQuery = 'SELECT id from users where id = ?'
        const verifiedValues = [ownerId]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);

        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Creator Invalid")
        }

        try {

            const query = 'INSERT INTO tournaments (name, owner_id, type,category, start_date, end_date, location, logo_url, winner_id) VALUES (?,?, ?, ?, ?, ?, ?, ?, ?)';
            const values = [name, ownerId, type, category,startDate, endDate,location,logoUrl,winnerId];
            const [result] = await connection.promise().query<ResultSetHeader>(query,values);
       
            const insertedID = result.insertId;

              

            return {
                status: `Tournament ${name} created sucesfully and id ${insertedID}`,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async updateTournament(id:number,tournamentDTO: TournamentDTO){
        const verifiedQuery = 'SELECT id from tournaments where id = ?'
        const verifiedValues = [id]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);
        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Invalid ID")
        }
        try {
            const {name,ownerId,type,category,startDate,endDate,location,logoUrl,winnerId} = tournamentDTO;
            const query = 'UPDATE tournaments SET name = ?, owner_id = ?, type = ?, start_date = ?, end_date = ?, location = ?, logo_url = ?, winner_id = ?, category = ? WHERE id = ?;';
            const values = [name, ownerId, type, startDate, endDate,location,logoUrl,winnerId,category,id];
            await connection.promise().query<ResultSetHeader>(query,values);
            
            return {
                status: `New #${id} updated sucesfully `,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async deleteTournament(id:number){
        const verifiedQuery = 'SELECT id from tournaments where id = ?'
        const verifiedValues = [id]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);
        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Invalid ID")
        }
        try {
            const query = 'DELETE FROM tournaments WHERE id = ?';
            const values = [id];
            await connection.promise().query<ResultSetHeader>(query,values);
            return {
                status: `Tournament #${id} deleted sucesfully `,
            }
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }   
   
}