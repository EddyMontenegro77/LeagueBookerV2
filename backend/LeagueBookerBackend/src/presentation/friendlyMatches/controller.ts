import { Request, Response } from "express";
import { CustomError, NewDTO} from "../../domain";
import { NewsService } from "../services";
import { FriendlyMatchService } from "../services/friendlymatch.service";
import { CreateFriendlyMatchDTO } from "../../domain/dtos/friendlyMatch/create.friendlymatch.dto";


export class FriendlyMatchController{
    constructor(public readonly friendlyMatchService: FriendlyMatchService) {}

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
    
    createMatch = (req: Request, res:Response) =>{
        const [error,friendlyMatchDTO] = CreateFriendlyMatchDTO.create(req.body)
        
        if(error) return res.status(400).json({error})
            
        this.friendlyMatchService.createMatch(friendlyMatchDTO!).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

    editMatch = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) res.status(400).json({"error": "ID invalid"})
            const [error,friendlyMatchDTO] = CreateFriendlyMatchDTO.create(req.body)
        
        this.friendlyMatchService.updateMatch(Number(id),friendlyMatchDTO!).then(
            status=> res.json(status)).catch(
                error=> this.handleError(error,res)
        )
        //return res.status(200).json({"Edit":"a"})

    }

    deleteMatch = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.friendlyMatchService.deleteMatch(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

      //  return res.status(200).json({"Delete":"a"})

    }
    
    getAllFriendlyMatches = (req: Request, res:Response) =>{
        this.friendlyMatchService.getFriendlyMatches().then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        

    }



    getMatch = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.friendlyMatchService.getFriendlyMatch(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
   

}