import { CustomError, NewDTO } from "../../domain";
import connection from "../../data/mysql/mysql-database-connection";
import { ResultSetHeader } from "mysql2";


export class NewsService{

    constructor(){}

    public async getNew(id:number){
        try { 
            const verifiedQuery = 'SELECT * from notices where id = ?' //TODO falta definir que se necesita en el front
            const verifiedValues = [id]
            
            
            const result = await connection.promise().query(verifiedQuery,verifiedValues);
            const myNew = result[0][0]

            if(!myNew){
                throw CustomError.badRequest("ID Not found")
            }
            return {
                new: myNew
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

      
    }

    public async getNews(){
        try { 
            const verifiedQuery = 'SELECT * from notices' //TODO falta definir que se necesita en el front

                       
            const result = await connection.promise().query(verifiedQuery);
            const myNews = result[0]

            return {
                news: myNews
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }
    public async getFeaturedNews(){
        try { 
            const verifiedQuery = 'SELECT * from notices where is_featured = 1' //TODO falta definir que se necesita en el front

                       
            const result = await connection.promise().query(verifiedQuery);
            const myNews = result[0]

            return {
                news: myNews
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }
    public async getNormalNews(){
        try { 
            const verifiedQuery = 'SELECT * from notices where is_featured = 0' //TODO falta definir que se necesita en el front

                       
            const result = await connection.promise().query(verifiedQuery);
            const myNews = result[0]

            return {
                news: myNews
            }
       
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }

    }


    public async createNew(newDto: NewDTO){
        const { title,description,creator,imageUrl,isFeatured} = newDto;
     
        
        const verifiedQuery = 'SELECT id from users where id = ?'
        const verifiedValues = [creator]
        

        const verifiedUser = await connection.promise().query(verifiedQuery,verifiedValues);

        if(!verifiedUser[0][0]){
            throw CustomError.badRequest("Creator invalid")
        }

        try {

            const query = ' INSERT INTO notices (title, description, image_url, creator, is_featured) VALUES (?, ?, ?, ?, ?)';
            const values = [title, description, imageUrl, creator, isFeatured];
            const [result] = await connection.promise().query<ResultSetHeader>(query,values);
       
            const insertedID = result.insertId;

              

            return {
                status: `New ${title} created sucesfully and id ${insertedID}`,
            }

            
        } catch (error) {
            throw CustomError.internalServer(`${ error }`);
        }
    }

    public async updateNew(id:number,newDto: NewDTO){
        const verifiedQuery = 'SELECT id from notices where id = ?'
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
        }
    }

    public async deleteNew(id:number){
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