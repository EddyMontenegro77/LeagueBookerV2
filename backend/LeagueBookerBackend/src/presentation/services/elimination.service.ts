import { CustomError, PlayerDTO } from "../../domain";
import connection from "../../data/mysql/mysql-database-connection";
import { ResultSetHeader } from "mysql2";
import { StageDTO } from "../../domain/dtos/Tournament/stage/stage.dto";


export class EliminationService{

    constructor(){}


    public async getStagesofTournament(id:number){
        try { 
            const verifiedQuery = 'SELECT * from tournaments_stage where id_tournament = ?' //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myStages = result[0]

            if(!myStages){
                throw CustomError.badRequest("ID Not found")
            }
            return {
                stages: myStages
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

    public async createStage(stageDTO: StageDTO){
        const { name,id_tournament} = stageDTO;
        //console.log(teamDto)

        
        const verifiedQuery = 'SELECT id from tournaments where id = ?'
        const verifiedValues = [id_tournament]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);
        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Invalid Tournament")
        }

        try {

            const query = ' INSERT INTO tournaments_stage (stage_name,id_tournament) VALUES (?, ?)';
            const values = [name,id_tournament]; 
            const [result] = await connection.promise().query<ResultSetHeader>(query,values);
       
            const insertedID = result.insertId;

              
            return {
                status: `Stage ${name} created sucesfully on Tournament #${id_tournament} and id ${insertedID}`,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async updateStage(id:number,newDto: StageDTO){
        const verifiedQuery = 'SELECT id from teams where id = ?'
        const verifiedValues = [id]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);
        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Invalid ID")
        }
        try {
            const { name} = newDto;
            const query = 'UPDATE teams SET name = ?, acronym = ?, logo_url = ?, owner_id = ?, coach_id = ?, category = ? WHERE id = ? ';
            const values = [name,id]; 
            await connection.promise().query<ResultSetHeader>(query,values);
            
            return {
                status: `Stage #${id} updated sucesfully `,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }


   
}