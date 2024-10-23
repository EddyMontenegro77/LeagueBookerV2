import { CustomError, TeamDTO, TeamInvitationDTO, UpdateInvitationStatusDTO } from "../../domain";
import connection from "../../data/mysql/mysql-database-connection";
import { ResultSetHeader } from "mysql2";


export class TeamInvitationCoachService{

    constructor(){}

    public async getInvitation(id:number){
        try { 
            const verifiedQuery = 'SELECT * from team_invitations_coach where id = ?' //TODO falta definir que se necesita en el front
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
            const verifiedQuery = 'SELECT * from team_invitations_coach where team_id = ?' //TODO falta definir que se necesita en el front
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
    public async getInvitationByPlayer(id:number){
        try { 
            const verifiedQuery = 'SELECT * from team_invitations_coach where coach_id = ?' //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myTeam = result[0]

            if(!myTeam){
                throw CustomError.badRequest("ID Not found")
            }

            return {
                invitationPlayer: myTeam
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

    public async getInvitations(){
        try { 
            const verifiedQuery = 'SELECT * from team_invitations_coach' //TODO falta definir que se necesita en el front

                       
            const result = await connection.promise().query(verifiedQuery);
            const myTeams = result[0]

            return {
                TeamInvitations: myTeams
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }

    public async createInvitation(teamInvitationDTO: TeamInvitationDTO){
        const { teamId, playerId }  = teamInvitationDTO;
        //console.log(teamInvitationDTO)

        const verifyPlayer = 'SELECT user_id from coaches where user_id = ?' //TODO: Cambiar a la tabla de coach?
        const verfiedValuePlayer = [playerId]
        

        const verifiedPlayer = await connection.promise().query(verifyPlayer,verfiedValuePlayer);

        if(!verifiedPlayer[0][0]){
            throw CustomError.badRequest("Coach invalid")
        }

        const verifyTeam = 'SELECT id from teams where id = ?' 
        const verifiedValueTeam = [teamId]
        

        const verifiedTeam = await connection.promise().query(verifyTeam,verifiedValueTeam);

        if(!verifiedTeam[0][0]){
            throw CustomError.badRequest("Team invalid")
        }
        console.log(teamId,playerId)
        const verifyInvi = 'Select * from team_invitations_coach where team_id = ? and coach_id = ?'
        const verifyValueInvi = [teamId,playerId]
        const verifiedInvi = await connection.promise().query(verifyInvi,verifyValueInvi);

        
        if(verifiedInvi[0][0]){
            throw CustomError.badRequest("Invitation already exists")
        }
        
        try {

            const query = ' INSERT INTO team_invitations_coach (team_id, coach_id) VALUES (?, ?);';
            const values = [teamId, playerId]; 
            const [result] = await connection.promise().query<ResultSetHeader>(query,values);
       
            const insertedID = result.insertId;

              
            return {
                status: `Team Invitation for Coach created sucesfully and id ${insertedID}`,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async updateInvitation(id:number,newDto: UpdateInvitationStatusDTO,playerid: number){
        const verifiedQuery = 'SELECT * from team_invitations_coach where id = ?'
        const verifiedValues = [id]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);
        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Invalid ID")
        }
        try {
            const { status } = newDto;
            const query = 'UPDATE team_invitations_coach SET status = ? WHERE id = ? AND coach_id = ? ;';
            const values = [status,id,playerid]; 
            await connection.promise().query<ResultSetHeader>(query,values);
            
            return {
                status: `Team Invitation #${id} updated sucesfully `,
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