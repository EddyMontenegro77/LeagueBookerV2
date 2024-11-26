import { CustomError } from "../../domain";
import connection from "../../data/mysql/mysql-database-connection";

import { CreateLeaguenDTO } from "../../domain/dtos/Tournament/LeagueTournament/create.league.dto";

import { RoundRobin } from "../../config/RoundRobin";
import { DoubleElimination } from "../../config/DoubleElimination";


export class LeagueService{

    constructor(){}


    public async getLeagueMatches(id:number){
        try { 
            const verifiedQuery = 'SELECT *, t1.name as nameHome, t2.name as awayName from leagueMatch,teams as t1, teams as t2 where tournament_id = ? and home_team_id = t1.id and away_team_id = t2.id; ' //TODO falta definir que se necesita en el front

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

    public async createLeague(stageDTO: CreateLeaguenDTO){
        const { tournament_id,idTeams,isDoubleRound } = stageDTO;
        try {
            console.log(stageDTO)

            for (const team of idTeams) {
                const verifyAccepted = `SELECT * FROM tournament_invitations WHERE tournament_id = ? AND team_id = ? AND status = 'accepted';`;
                const verifiedValues = [tournament_id, team];

                const [result] = await connection.promise().query(verifyAccepted, verifiedValues);
                console.log(result)

                if (Array.isArray(result) && result.length === 0) {
                    throw CustomError.badRequest(`ID of team #${team} was not accepted`);
                }
            } // Valida que exista la invitacion y esten aceptados
            const idString = idTeams.map(num => num.toString());

            const futureMatches = RoundRobin(idTeams,1,false)
            console.log(futureMatches)
           for(let index = 0; index < futureMatches.length; index++ ){
                const matchesTeam = futureMatches[index];
                const homeTeam =matchesTeam.player1
                const awayTeam =matchesTeam.player2
                const stage_id = matchesTeam.round


                const verifyAccepted = `INSERT INTO leagueMatch (home_team_id, away_team_id, tournament_id, stage_id) VALUES (?, ?, ?, ?)`;
                const verifiedValues = [homeTeam, awayTeam,tournament_id,"Jornada " + stage_id];
                //console.log(verifiedValues)
                const [result] = await connection.promise().query(verifyAccepted, verifiedValues);

                
            }
    
            return {
                status:"All league matches have been completed. Kindly update the date, time, and any other necessary details"
            }
            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
        
    }


    



   
}