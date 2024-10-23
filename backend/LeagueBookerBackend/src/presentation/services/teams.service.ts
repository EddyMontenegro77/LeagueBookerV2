import { CustomError, TeamDTO } from "../../domain";
import connection from "../../data/mysql/mysql-database-connection";
import { ResultSetHeader } from "mysql2";


export class TeamsService{

    constructor(){}

    public async getTeam(id:number){
        try { 
            const verifiedQuery = 'select teams.name, teams.acronym, teams.category, teams.logo_url , u1.name as ownerName, u2.name as coachName from teams,users as u1, users as u2 where teams.id = ? and owner_id = u1.id and coach_id = u2.id;' //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myTeam = result[0][0]

            if(!myTeam){
                throw CustomError.badRequest("ID Not found")
            }
            return {
                team: myTeam
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

    public async getTeams(){
        try { 
            const verifiedQuery = 'SELECT * from teams' //TODO falta definir que se necesita en el front

                       
            const result = await connection.promise().query(verifiedQuery);
            const myTeams = result[0]

            return {
                teams: myTeams
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }

    public async createTeam(teamDto: TeamDTO){
        const { name, acronym, ownerId, coachId, category, logoUrl } = teamDto;
        //console.log(teamDto)

        const verifyCoach = 'SELECT id from users where id = ?' //TODO: Cambiar a la tabla de coach?
        const verifiedValueCoach = [coachId]
        

        const verifiedCoach = await connection.promise().query(verifyCoach,verifiedValueCoach);

        if(!verifiedCoach[0][0]){
            throw CustomError.badRequest("Coach invalid")
        }

        const verifyOwner = 'SELECT id from users where id = ?' 
        const verifiedValueOwner = [ownerId]
        

        const verifiedOwner = await connection.promise().query(verifyOwner,verifiedValueOwner);

        if(!verifiedOwner[0][0]){
            throw CustomError.badRequest("Creator invalid")
        }
    
        

        try {

            const query = ' INSERT INTO teams (name,acronym, logo_url, owner_id, coach_id,category) VALUES (?, ?, ?, ?, ?, ?)';
            const values = [name, acronym, logoUrl, ownerId, coachId, category]; 
            const [result] = await connection.promise().query<ResultSetHeader>(query,values);
       
            const insertedID = result.insertId;

              
            return {
                status: `Team ${name} created sucesfully and id ${insertedID}`,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async updateTeam(id:number,newDto: TeamDTO){
        const verifiedQuery = 'SELECT id from teams where id = ?'
        const verifiedValues = [id]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);
        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Invalid ID")
        }
        try {
            const { name, acronym, ownerId, coachId, category, logoUrl } = newDto;
            const query = 'UPDATE teams SET name = ?, acronym = ?, logo_url = ?, owner_id = ?, coach_id = ?, category = ? WHERE id = ? ';
            const values = [name, acronym, logoUrl, ownerId, coachId, category,id]; 
            await connection.promise().query<ResultSetHeader>(query,values);
            
            return {
                status: `Team #${id} updated sucesfully `,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async deleteTeam(id:number){
        const verifiedQuery = 'SELECT id from teams where id = ?'
        const verifiedValues = [id]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);
        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Invalid ID")
        }
        try {
            const query = 'DELETE FROM teams WHERE id = ?';
            const values = [id];
            await connection.promise().query<ResultSetHeader>(query,values);
            return {
                status: `Team with #${id} deleted sucesfully `,
            }
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }   

    public async searchTeamsCategory(search:string,category){
        
        try { 
            const verifiedQuery = `SELECT * FROM teams WHERE name LIKE CONCAT('%', ?, '%') and category = ?;` //TODO falta definir que se necesita en el front
            const verifiedValues = [search,category]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myTournament = result[0]

            if(!myTournament){
                throw CustomError.badRequest("ID Not found")
            }
            return {
                teams: myTournament
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }
    public async searchTeams(search:string){
        
        try { 
            const verifiedQuery = `SELECT * FROM teams WHERE name LIKE CONCAT('%', ?, '%');` //TODO falta definir que se necesita en el front
            const verifiedValues = [search]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myTournament = result[0]

            if(!myTournament){
                throw CustomError.badRequest("ID Not found")
            }
            return {
                teams: myTournament
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

    
   
}