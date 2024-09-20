import { CustomError, NewDTO } from "../../domain";
import connection from "../../data/mysql/mysql-database-connection";
import { ResultSetHeader } from "mysql2";
import { CreateFriendlyMatchDTO } from "../../domain/dtos/friendlyMatch/create.friendlymatch.dto";


export class FriendlyMatchService{

    constructor(){}

    public async getFriendlyMatch(id:number){
        try { 
            const verifiedQuery = 'select fm.*,t1.name as HomeName, t2.name as AwayName from friendlyMatches fm, teams as t1, teams as t2 where fm.id = ? and home_team_id = t1.id and away_team_id = t2.id;' //TODO falta definir que se necesita en el front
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

    





    public async createMatch(newDto: CreateFriendlyMatchDTO){
        const { team1,team2,matchDate,matchTime,matchLocation} = newDto;
     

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

            const query = ' INSERT INTO friendlyMatches (home_team_id, away_team_id, matchDate, matchTime, location) VALUES (?, ?, ?, ?, ?)';
            const values = [team1,team2,matchDate,matchTime,matchLocation];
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
   
}