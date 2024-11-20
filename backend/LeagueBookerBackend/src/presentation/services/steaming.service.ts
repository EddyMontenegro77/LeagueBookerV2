import { CustomError, NewDTO } from "../../domain";
import connection from "../../data/mysql/mysql-database-connection";
import { ResultSetHeader } from "mysql2";
import crypto from 'crypto';
import { Uuid } from "../../config";

export class StreamingService{

    constructor(){}

    public async getNew(id:number){
        try { 
            const verifiedQuery = 'SELECT streamingUser, streamingKey FROM users WHERE id = ?'; // Consulta solo los campos necesarios
            const verifiedValues = [id];
            
            const result = await connection.promise().query(verifiedQuery, verifiedValues);
            const user = result[0][0]; // Accedemos al primer resultado
            
            if (!user) {
                throw CustomError.badRequest("ID Not found");
            }
    
            return {
                streamingCredentials: {
                    streamingUser: user.streamingUser,
                    streamingKey: user.streamingKey
                }
            };
           
        } catch (error) {
            throw CustomError.internalServer(`${error}`);
        }
    }


    public async createNew(id:number,id_friendlyMatch: number){
        try {
            
            const verifiedQuery = 'SELECT * FROM users WHERE id = ?';
            const verifiedValues = [id];
            
            // Verificamos si el usuario existe
            const result = await connection.promise().query(verifiedQuery, verifiedValues);
            const user = result[0][0];
        
            if (!user) {
                throw CustomError.badRequest("ID Not found");
            }
        
            // Generamos el streamingUser como un hash del id
            const streamingUser = crypto.createHash('sha256').update(id.toString()).digest('hex');
        
            // Generamos un UUID v4 para la streamingKey
            const streamingKey = Uuid.v4();
        
            // Actualizamos las credenciales de streaming del usuario en la base de datos
            const updateQuery = 'UPDATE users SET streamingUser = ?, streamingKey = ? WHERE id = ?';
            const updateValues = [streamingUser, streamingKey, id];
            
            await connection.promise().query(updateQuery, updateValues);
    
            const verifiedQueryMatch = 'SELECT * FROM friendlyMatches WHERE id = ?';
            const verifiedValuesMatch = [id_friendlyMatch];
            
            // Verificamos si el usuario existe
            const resultMatch = await connection.promise().query(verifiedQueryMatch, verifiedValuesMatch);
            const match = resultMatch[0][0];
        
            if (!match) {
                throw CustomError.badRequest("ID Not found");
            }
    
            const updateQueryMatch = 'UPDATE friendlyMatches SET stream_id = ? WHERE id = ?';
            const updateValuesMatch = [streamingUser, id_friendlyMatch];
            
            await connection.promise().query(updateQueryMatch, updateValuesMatch);
        
            return {
                streamingCredentials: {
                    streamingUser,
                    streamingKey
                }
            };
        } catch (error) {
            console.log(error)
        }

            

    }

    public async updateNew(user:string, key :string){
        try {
            console.log(user,key)
            // Consulta para verificar si existen las credenciales de streaming
            const verifiedQuery = 'SELECT * FROM users WHERE streamingUser = ? AND streamingKey = ?';
            const verifiedValues = [user, key];
            
            // Realizamos la consulta
            const result = await connection.promise().query(verifiedQuery, verifiedValues);
            const userResult = result[0][0]; // Accedemos al primer resultado
    
            if (!userResult) {
                throw CustomError.badRequest("Invalid streaming credentials");
            }
    
            return {
                user: {
                    id: userResult.id,
                    streamingUser: userResult.streamingUser,
                    streamingKey: userResult.streamingKey,
                }
            };
        } catch (error) {
            console.error(error);
            throw CustomError.internalServer(`${error}`);
        }
    
    }

    public async getUserIDforStream(id:number){
        try { 
            const verifiedQuery = 'SELECT stream_id FROM friendlyMatches WHERE id = ?'; // Consulta solo los campos necesarios
            const verifiedValues = [id];
            
            const result = await connection.promise().query(verifiedQuery, verifiedValues);
            const user = result[0][0]; // Accedemos al primer resultado
            
            if (!user) {
                throw CustomError.badRequest("ID Not found");
            }
            if(user.stream_id == null){
                user.stream_id = "Stream id not found "
            }
    
            return {
                streamingCredentials: {
                    streamingUser: user.stream_id,
                }
            };
           
        } catch (error) {
            throw CustomError.internalServer(`${error}`);
        }
    }

}