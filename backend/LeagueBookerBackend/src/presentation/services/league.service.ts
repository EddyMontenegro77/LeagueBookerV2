import { CustomError, PlayerDTO } from "../../domain";
import connection from "../../data/mysql/mysql-database-connection";
import { ResultSetHeader } from "mysql2";
import { StageDTO } from "../../domain/dtos/Tournament/stage/stage.dto";
import { CreateLeaguenDTO } from "../../domain/dtos/Tournament/LeagueTournament/create.league.dto";


export class LeagueService{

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

    public async createLeague(stageDTO: CreateLeaguenDTO){
        const { tournament_id,idTeams,isDoubleRound } = stageDTO;
        try {

            for (const team of idTeams) {
                const verifyAccepted = `SELECT * FROM tournament_invitations WHERE tournament_id = ? AND team_id = ? AND status = 'accepted';`;
                const verifiedValues = [tournament_id, team];

                const [result] = await connection.promise().query(verifyAccepted, verifiedValues);
  

                if (Array.isArray(result) && result.length === 0) {
                    throw CustomError.badRequest(`ID of team #${team} was not accepted`);
                }
            } // Valida que exista la invitacion y esten aceptados
 
            const futureMatches =this.generateLeagueMatches(idTeams,isDoubleRound)
            
            //console.log(futureMatches)
            for(let index = 0; index < futureMatches.length; index++ ){
                const matchesTeam = futureMatches[index];
                const homeTeam =matchesTeam.home_team
                const awayTeam =matchesTeam.away_team


                const verifyAccepted = `INSERT INTO leagueMatch (home_team_id, away_team_id, tournament_id, stage_id) VALUES (?, ?, ?, ?)`;
                const verifiedValues = [homeTeam, awayTeam,tournament_id,"Jornada" + (index+1)];
                const [result] = await connection.promise().query(verifyAccepted, verifiedValues);

                
            }
    
            return {
                status:"All league matches have been completed. Kindly update the date, time, and any other necessary details"
            }
            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
        
    }

    private generateLeagueMatches(teams:number[], isDoubleRound:boolean) {
        const matches = [];

        for (let i = 0; i < teams.length; i++) {
            for (let j = i + 1; j < teams.length; j++) {
                matches.push({
                    home_team: teams[i],
                    away_team: teams[j],

                });

                if (isDoubleRound) {
                    matches.push({
                        home_team: teams[j],
                        away_team: teams[i],

                    });
                }
            }

            
        }
        
        return matches;
    }


    



   
}