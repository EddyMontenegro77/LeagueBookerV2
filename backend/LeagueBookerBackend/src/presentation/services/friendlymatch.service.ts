import { CustomError, FriendlyMatchEventDTO, NewDTO } from "../../domain";
import connection from "../../data/mysql/mysql-database-connection";
import { ResultSetHeader } from "mysql2";
import { CreateFriendlyMatchDTO } from "../../domain/dtos/friendlyMatch/create.friendlymatch.dto";


export class FriendlyMatchService{

    constructor(){}

    public async getFriendlyMatch(id:number){
        try { 
            const verifiedQuery = 'select fm.*,t1.name as HomeName, t2.name as AwayName, t1.coach_id as CoachHome, t2.coach_id as CoachAway,t1.owner_id   from friendlyMatches fm, teams as t1, teams as t2 where fm.id = ? and home_team_id = t1.id and away_team_id = t2.id;' //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myNew = result[0][0]

            if(!myNew){
                throw CustomError.badRequest("ID Not found")
            }
            return {
                friendlyMatch: myNew
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

    public async getFriendlyMatches(){
        try { 
            const verifiedQuery = `SELECT 
                                    fm.id, t1.name as t1name,  t2.name as t2name, t1.logo_url as t1logo,t2.logo_url as t2logo, matchDate, matchTime, location, 
                                    score_home, score_away, status, winnerId
                                    FROM friendlyMatches as fm, teams as t1, teams as t2 where home_team_id = t1.id and away_team_id = t2.id
                                    ORDER BY matchDate, matchTime ; ` //TODO falta definir que se necesita en el front
       
           const [rows] = await connection.promise().query(verifiedQuery);
            const matches = rows as any[]; // Asegurar el tipo
    
            // Agrupar los partidos por fecha
            
            const formattedMatches = matches.map(match => ({
                ...match,
                matchDate: new Date(match.matchDate).toISOString().split('T')[0]  // Formato "YYYY-MM-DD"
            }));
            
            const groupedMatches = this.groupMatchesByDate(formattedMatches);
            return {
                friendlyMatches: groupedMatches
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }

    public async getEventsOfTheMatch(id:number){
        try { 
            const verifiedQuery = `select event_type, minute, teams.name as TeamName, users.name as PlayerName from friendly_match_events, teams,users where match_id = ? and team_id = teams.id and player_id = users.id;` //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
           const [rows] = await connection.promise().query(verifiedQuery,verifiedValues);
    
            
            return {
                eventsOfMatch: rows
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }

    public async getEventsofTeam(id:number,match_id :number){
        try { 
            const verifiedQuery = `select * from friendly_match_events where match_id = ? and team_id = ?;` //TODO falta definir que se necesita en el front
            const verifiedValues = [match_id,id]
           const [rows] = await connection.promise().query(verifiedQuery,verifiedValues);
    
            
            return {
                eventsOfMatch: rows
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }

    private groupMatchesByDate(matches: any[]) {

        const events: any[] = [];
    
        // Agrupar los partidos por fecha
        const grouped = matches.reduce((acc, match) => {
            const matchDate = match.matchDate;
            if (!acc[matchDate]) {
                acc[matchDate] = [];
            }
            acc[matchDate].push(match);
            return acc;
        }, {} as { [key: string]: any[] });
    
        // Convertir el objeto agrupado en un array de eventos
        for (const [date, matches] of Object.entries(grouped)) {
            events.push({ date, matches });
        }
    
        return events;
    }

    public async getStatsofTeam(match_id :number){
        try { 
            const verifiedQuery = `SELECT 
                                        f.id AS match_id,
                                        f.home_team_id,
                                        f.away_team_id,
                                        f.possession_home,
                                        f.possession_away,
                                        f.avg_speed_home,
                                        f.avg_speed_away,
                                        COUNT(CASE WHEN e.event_type = 'goal' AND e.team_id = f.home_team_id THEN 1 END) AS home_goals,
                                        COUNT(CASE WHEN e.event_type = 'goal' AND e.team_id = f.away_team_id THEN 1 END) AS away_goals,
                                        COUNT(CASE WHEN e.event_type = 'yellow card' AND e.team_id = f.home_team_id THEN 1 END) AS home_yellow_cards,
                                        COUNT(CASE WHEN e.event_type = 'yellow card' AND e.team_id = f.away_team_id THEN 1 END) AS away_yellow_cards,
                                        COUNT(CASE WHEN e.event_type = 'red card' AND e.team_id = f.home_team_id THEN 1 END) AS home_red_cards,
                                        COUNT(CASE WHEN e.event_type = 'red card' AND e.team_id = f.away_team_id THEN 1 END) AS away_red_cards,
                                        COUNT(CASE WHEN e.event_type = 'corner' AND e.team_id = f.home_team_id THEN 1 END) AS home_corners,
                                        COUNT(CASE WHEN e.event_type = 'corner' AND e.team_id = f.away_team_id THEN 1 END) AS away_corners,
                                        COUNT(CASE WHEN e.event_type = 'foul' AND e.team_id = f.home_team_id THEN 1 END) AS home_fouls,
                                        COUNT(CASE WHEN e.event_type = 'foul' AND e.team_id = f.away_team_id THEN 1 END) AS away_fouls,
                                        COUNT(CASE WHEN e.event_type = 'offside' AND e.team_id = f.home_team_id THEN 1 END) AS home_offsides,
                                        COUNT(CASE WHEN e.event_type = 'offside' AND e.team_id = f.away_team_id THEN 1 END) AS away_offsides
                                    FROM 
                                        friendlyMatches f
                                    LEFT JOIN 
                                        friendly_match_events e ON f.id = e.match_id
                                    WHERE 
                                        f.id = ? 
                                    GROUP BY 
                                        f.id;` //TODO falta definir que se necesita en el front
            const verifiedValues = [match_id]
           const [rows] = await connection.promise().query(verifiedQuery,verifiedValues);
    
           const matchStats = {
            homeStats: {
                goals: rows[0].home_goals,
                yellow_cards: rows[0].home_yellow_cards,
                red_cards: rows[0].home_red_cards,
                corners: rows[0].home_corners,
                fouls: rows[0].home_fouls,
                offsides: rows[0].home_offsides,
                possession: rows[0].possession_home,
                avg_speed: rows[0].avg_speed_home,
            },
            awayStats: {
                goals: rows[0].away_goals,
                yellow_cards: rows[0].away_yellow_cards,
                red_cards: rows[0].away_red_cards,
                corners: rows[0].away_corners,
                fouls: rows[0].away_fouls,
                offsides: rows[0].away_offsides,
                possession: rows[0].possession_away,
                avg_speed: rows[0].avg_speed_away,
            },
        }; 

            return {
                statsOfMatch: matchStats
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }


    public async createEvent(eventDTO: FriendlyMatchEventDTO){
        const { matchId, teamId, playerId, eventType, minute }  = eventDTO;

     
        const verifyMatch = 'SELECT id from friendlyMatches where id = ?'
        const verifiedMatchValue = [matchId]
        

        const verifiedMatch = await connection.promise().query(verifyMatch,verifiedMatchValue);

        if(!verifiedMatch[0][0]){
            throw CustomError.badRequest("Match is not a valid Match")
        }


        const verifiedQuery = 'SELECT id,name from teams where id = ?'
        const verifiedValues = [teamId]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);

        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Team is not a valid team")
        }


        const verifiedQuery2 = 'SELECT user_id from players where user_id = ?'
        const verifiedValues2 = [playerId]
        

        const verifiedUser2 = await connection.promise().query(verifiedQuery2,verifiedValues2);

        if(!verifiedUser2[0][0]){
            throw CustomError.badRequest("Player is not a valid player")
        }

        try {

            const query = ' INSERT INTO friendly_match_events (match_id, team_id, player_id, event_type, minute) VALUES (?, ?, ?, ?, ?);';
            const values = [matchId, teamId, playerId, eventType, minute ];
            const [result] = await connection.promise().query<ResultSetHeader>(query,values);
       
            const insertedID = result.insertId;

              

            return {
                status: `Event ${eventType} created for match ${verifiedMatch[0][0].id} at minute ${minute}.`,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }





    public async createMatch(newDto: CreateFriendlyMatchDTO){
        const { team1,team2,matchDate,matchTime,matchLocation,creator} = newDto;
     

        const verifiedQuery = 'SELECT id,name from teams where id = ?'
        const verifiedValues = [team1]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);

        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Team 1 is not a valid team")
        }
        const verifiedQuery2 = 'SELECT id,name from teams where id = ?'
        const verifiedValues2 = [team2]
        

        const verifiedUser2 = await connection.promise().query(verifiedQuery2,verifiedValues2);

        if(!verifiedUser2[0][0]){
            throw CustomError.badRequest("Team 2 is not a valid team")
        }

        try {

            const query = ' INSERT INTO friendlyMatches (home_team_id, away_team_id, matchDate, matchTime, location,creator) VALUES (?, ?, ?, ?, ?,?)';
            const values = [team1,team2,matchDate,matchTime,matchLocation,creator];
            const [result] = await connection.promise().query<ResultSetHeader>(query,values);
       
            const insertedID = result.insertId;

              

            return {
                status: `Friendly Match bewtween ${verifiedUser[0][0].name} - ${verifiedUser2[0][0].name} created sucesfully and id ${insertedID}`,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async updateMatch(id:number,newDto: CreateFriendlyMatchDTO){
        /*const verifiedQuery = 'SELECT id from notices where id = ?'
        const verifiedValues = [id]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);
        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Invalid ID")
        }
        try {
            const { title,description,creator,imageUrl,isFeatured} = newDto;
            const query = 'UPDATE notices SET title = ?, description = ?, image_url = ?, creator = ?, is_featured = ? WHERE id = ?';
            const values = [title, description, imageUrl, creator, isFeatured,id];
            await connection.promise().query<ResultSetHeader>(query,values);
            
            return {
                status: `New #${id} updated sucesfully `,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }*/
    }

    public async deleteMatch(id:number){
        const verifiedQuery = 'SELECT id from notices where id = ?'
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

    }
    
    public async getPlayersOfMatch(id_team: number){
        try { 
            const verifiedQuery = `select * from team_invitations, players, users as u where team_id = ? and status = 'accepted' and player_id = user_id and user_id = u.id;` //TODO falta definir que se necesita en el front
            const verifiedValues = [id_team]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myNew = result[0]

            if(!myNew){
                throw CustomError.badRequest("ID Not found")
            }
            return {
                players: myNew
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async updatePositionPlayers(data:any ){
        let updateResults = []
        for (const player of data) {
            try {
                console.log(player)
                const result = await this.updatePlayerPosition(player.id, player.team_id, player.position);
                updateResults.push(result);
            } catch (error) {
                // Handle error for individual player updates
                updateResults.push({ error: `Failed to update player ID ${player.id}: ${error.message}` });
            }
        }
        console.log(updateResults)
        return {
            status:"Completed"
        }

    }

    public async updatePlayerPosition(playerId: number, teamId: number, position: { x: number, y: number }) {
        try {
            
            // Verify if the player exists
            const verifyPlayerQuery = `SELECT id FROM team_invitations WHERE player_id = ? AND team_id = ? and status = 'accepted' `;
            const playerValues = [playerId, teamId];
           
            const [playerResult] = await connection.promise().query(verifyPlayerQuery, playerValues);
            
            if (!playerResult[0]) {
                throw CustomError.badRequest("Player not found in the specified team");
            }
            
            // Update the player's position
            const updatePositionQuery = `UPDATE team_invitations SET position_x = ?, position_y = ? WHERE player_id = ? AND team_id = ? AND status = 'accepted' `;
            
            const updateValues = [position.x, position.y, playerId,teamId];
            await connection.promise().query(updatePositionQuery, updateValues);
    
            return {
                status: `Player position updated successfully.`
            };
    
        } catch (error) {
            throw CustomError.internalServer(`${error}`);
        }
    }
   

    public async updatePossession(data:any, id:number){
        try {
            const updatePositionQuery = `UPDATE friendlyMatches SET possession_home = ?, possession_away = ? WHERE id = ? `;
            
            const updateValues = [data.possession_home, data.possession_away,id];
            await connection.promise().query(updatePositionQuery, updateValues);
            
            return {
                status: `Team possesion updated successfully.`
            };
        } catch (error) {
            throw CustomError.internalServer(`${error}`);
        }
    }
}