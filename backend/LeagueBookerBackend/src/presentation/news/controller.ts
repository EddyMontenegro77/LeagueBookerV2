import { Request, Response } from "express";
import { CustomError, NewDTO} from "../../domain";
import { NewsService } from "../services";


export class NewsController{
    constructor(public readonly newsService: NewsService) {}

    private handleError = (error: unknown,res:Response)=>{
        
        if(error instanceof CustomError){
            return res.status(error.statusCode).json({error:error.message})
        }
       // console.log(`${error}`)
        return res.status(500).json({error: 'Internal server error'})
    }



    prueba = (req: Request, res:Response) =>{

        return res.status(200).json({"Hola mundo":'mundo'})

    }
    
    createNew = (req: Request, res:Response) =>{
        const [error,newDto] = NewDTO.create(req.body)
        
        if(error) return res.status(400).json({error})
            
        this.newsService.createNew(newDto!).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

    editNew = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) res.status(400).json({"error": "ID invalid"})
        const [error,newDto] = NewDTO.create(req.body)
        
        this.newsService.updateNew(Number(id),newDto).then(
            status=> res.json(status)).catch(
                error=> this.handleError(error,res)
        )
        //return res.status(200).json({"Edit":"a"})

    }

    deleteNew = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.newsService.deleteNew(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

      //  return res.status(200).json({"Delete":"a"})

    }
    
    getAllNews = (req: Request, res:Response) =>{
        this.newsService.getNews().then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        

    }

    getFeaturedNews = (req: Request, res:Response) =>{
        this.newsService.getFeaturedNews().then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        
    }
    
    getNormalNews = (req: Request, res:Response) =>{
        this.newsService.getNormalNews().then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        
    }

    getNew = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.newsService.getNew(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
   

}