import { CustomError, TeamDTO, TeamInvitationDTO, UpdateInvitationStatusDTO } from "../../domain";
import connection from "../../data/mysql/mysql-database-connection";
import { ResultSetHeader } from "mysql2";


export class TeamInvitationService{

    constructor(){}

    public async getInvitation(id:number){
        try { 
            const verifiedQuery = 'SELECT * from team_invitations where id = ?' //TODO falta definir que se necesita en el front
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
            const verifiedQuery = 'SELECT player_id as id, name,status from team_invitations,users where team_id = ? and player_id = users.id;' //TODO falta definir que se necesita en el front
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
            const verifiedQuery = `SELECT team_invitations.id, name,teams.id as team_id from team_invitations, teams where player_id = ? and team_id = teams.id and status= 'pending';` //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
            
            
            const [result] = await connection.promise().query(verifiedQuery,verifiedValues);
            const myTeams = result as any[]
            
            
            if(!myTeams){
                throw CustomError.badRequest("ID Not found")
            }

            myTeams.forEach(myteam => {
                myteam.message= `You've been invited to join ${myteam.name}! Will you accept?`
                myteam.link = `team/${myteam.team_id}`
                myteam.isInvitation = true
                
            });

            return {
                invitationPlayer: myTeams
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

    public async getInvitations(){
        try { 
            const verifiedQuery = 'SELECT * from team_invitations' //TODO falta definir que se necesita en el front

                       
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

        const verifyPlayer = 'SELECT user_id from players where user_id = ?' //TODO: Cambiar a la tabla de coach?
        const verfiedValuePlayer = [playerId]
        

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
        //console.log(teamId,playerId)
        const verifyInvi = 'Select * from team_invitations where team_id = ? and player_id = ?'
        const verifyValueInvi = [teamId,playerId]
        const verifiedInvi = await connection.promise().query(verifyInvi,verifyValueInvi);

        
        if(verifiedInvi[0][0]){
            throw CustomError.badRequest("Invitation already exists")
        }
        
        try {

            const query = ' INSERT INTO team_invitations (team_id, player_id) VALUES (?, ?);';
            const values = [teamId, playerId]; 
            const [result] = await connection.promise().query<ResultSetHeader>(query,values);
       
            const insertedID = result.insertId;

              
            return {
                status: `Team Invitation created sucesfully and id ${insertedID}`,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async updateInvitation(id:number,newDto: UpdateInvitationStatusDTO,playerid: number){

        const verifiedQuery = 'SELECT * from team_invitations where id = ?'
        const verifiedValues = [id]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);
        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Invalid ID")
        }
        try {
            const { status } = newDto;
            const query = 'UPDATE team_invitations SET status = ? WHERE id = ? AND player_id = ? ;';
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