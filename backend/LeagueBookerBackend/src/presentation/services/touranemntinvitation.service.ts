import { CustomError, TournamentInvitationDTO, UpdateInvitationStatusDTO, UpdateTournamentInvitationStatusDTO } from "../../domain";
import connection from "../../data/mysql/mysql-database-connection";
import { ResultSetHeader } from "mysql2";


export class TournamentInvitationService{

    constructor(){}

    public async getInvitation(id:number){
        try { 
            const verifiedQuery = 'SELECT * from tournament_invitations where id = ?' //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myTeamInvitation = result[0][0]

            if(!myTeamInvitation){
                throw CustomError.badRequest("ID Not found")
            }
            return {
                teamInvitation: myTeamInvitation
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

    public async getInvitationByTeam(id:number){
        try { 
            const verifiedQuery = 'SELECT * from tournament_invitations where team_id = ?' //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myTeam = result[0]

            if(!myTeam){
                throw CustomError.badRequest("ID Not found")
            }
            return {
                invitationTeam: myTeam
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }
    public async getInvitationByTournament(id:number){
        try { 
            const verifiedQuery = 'SELECT tm.id,tm.name,status, t.name as tournamentName from tournament_invitations, tournaments as t,teams as tm where tournament_id = ? and t.id= tournament_id and tm.id = team_id; ' //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myTeam = result[0]

            if(!myTeam){
                throw CustomError.badRequest("ID Not found")
            }

            return {
                invitationTournament: myTeam
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

    public async getInvitationByOwner(id:number){
        try { 
            const verifiedQuery = ` SELECT tm.id ,tm.name ,status,t.name as tournamentName, t.id as id_t from tournament_invitations, tournaments as t,teams as tm where tm.owner_id = ? and t.id= tournament_id and tm.id = team_id and status = 'pending'; ` //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
            
            
            const [result] = await connection.promise().query(verifiedQuery,verifiedValues);
            const myTeams = result as any[]

            if(!myTeams){
                throw CustomError.badRequest("ID Not found")
            }
            myTeams.forEach(myteam => {
                myteam.message= `You've been invited to join ${myteam.tournamentName} with the team ${myteam.name}! Will you accept?`
                myteam.link = `tournament/${myteam.id_t}`
                myteam.isInvitation = true
                
            });
            return {
                invitationTournament: myTeams
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

    public async getInvitations(){
        try { 
            const verifiedQuery = 'SELECT * from tournament_invitations' //TODO falta definir que se necesita en el front

                       
            const result = await connection.promise().query(verifiedQuery);
            const myTeams = result[0]

            return {
                TeamInvitations: myTeams
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }

    public async createInvitation(teamInvitationDTO: TournamentInvitationDTO){
        const { teamId,tournamentId }  = teamInvitationDTO;
        //console.log(teamInvitationDTO)

        const verifyPlayer = 'SELECT id from tournaments where id = ?';
        const verfiedValuePlayer = [tournamentId]
        

        const verifiedPlayer = await connection.promise().query(verifyPlayer,verfiedValuePlayer);

        if(!verifiedPlayer[0][0]){
            throw CustomError.badRequest("Player invalid")
        }

        const verifyTeam = 'SELECT id from teams where id = ?' 
        const verifiedValueTeam = [teamId]
        

        const verifiedTeam = await connection.promise().query(verifyTeam,verifiedValueTeam);

        if(!verifiedTeam[0][0]){
            throw CustomError.badRequest("Team invalid")
        }

        try {

            const query = ' INSERT INTO tournament_invitations (team_id, tournament_id) VALUES (?, ?);';
            const values = [teamId, tournamentId]; 
            const [result] = await connection.promise().query<ResultSetHeader>(query,values);
       
            const insertedID = result.insertId;

              
            return {
                status: `Team Invitation created sucesfully and id ${insertedID}`,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async updateInvitation(tournamentid:number,newDto: UpdateTournamentInvitationStatusDTO,teamid: number){
        const verifiedQuery = 'SELECT * from tournament_invitations where tournament_id = ?'
        const verifiedValues = [tournamentid]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);
        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Invalid Tournament ID")
        }

        const verifiedQuery2 = 'SELECT * from tournament_invitations where team_id = ?'
        const verifiedValues2 = [teamid]
        

        const verifiedUser2 = await connection.promise().query(verifiedQuery2,verifiedValues2);
        if(!verifiedUser2[0][0]){
            throw CustomError.badRequest("Invalid Team ID")
        }


        try {
            const { status } = newDto;
            const query = 'UPDATE tournament_invitations SET status = ? WHERE tournament_id = ? AND team_id = ? ;';
            const values = [status,tournamentid,teamid]; 
            await connection.promise().query<ResultSetHeader>(query,values);
            
            return {
                status: `Team Invitation updated sucesfully `,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async deleteInvitation(id:number){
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
   
}