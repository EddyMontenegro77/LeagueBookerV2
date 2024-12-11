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


    public async createMatches(data: any){
        const {idTeams, tournament_id} = data

        const query = `INSERT INTO eliminationMatch (home_team_id, away_team_id, tournament_id) VALUES (?, ?, ?)`;

        try {
      
          // Generar partidos por pares e insertar en la base de datos
          for (let i = 0; i < idTeams.length; i += 2) {
            if (i + 1 < idTeams.length) {
              const homeTeamId = idTeams[i];
              const awayTeamId = idTeams[i + 1];
      
              // Ejecutar el query con los valores
              await connection.execute(query, [Number(homeTeamId), Number(awayTeamId), Number(tournament_id)]);

            }
          }
          return {
            status: 'Matches created successfully',
          }

        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async getEliminationMatches(id:number){
        try { 
            const verifiedQuery = 'SELECT *, t1.name as nameHome, t2.name as awayName, eliminationMatch.id as id_league from eliminationMatch,teams as t1, teams as t2 where tournament_id = ? and home_team_id = t1.id and away_team_id = t2.id order by eliminationMatch.id; ' //TODO falta definir que se necesita en el front

            const verifiedValues = [id]
            
            
            const [result] = await connection.promise().query(verifiedQuery,verifiedValues);
            const myMatches = result[0]

            if(!myMatches){
                throw CustomError.badRequest("ID Not found")
            }
            const matches = result as any[]; // Asegurar el tipo
           /* console.log(matches)
            const groupedMatches = matches.reduce((acc, match) => {
                const stage = match.stage_id;
            
                if (!acc[stage]) {
                    acc[stage] = []; // Inicializa el arreglo si no existe
                }
            
                acc[stage].push(match); // Agrega el partido al grupo correspondiente
                return acc;
            }, {});*/

            
   


            return {
                matches: matches
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

   
}