import { Request, Response } from "express";
import { CustomError, NewDTO} from "../../domain";
import { StreamingService } from "../services";


export class StreamingController{
    constructor(public readonly streamingService: StreamingService) {}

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
        const id = req.params.id 
        const id_friendlyMatch = req.params.id_friendlyMatch
        if(isNaN(Number(id))) res.status(400).json({"error": "ID invalid"})
        if(isNaN(Number(id_friendlyMatch))) res.status(400).json({"error": "ID Match invalid"})  

        this.streamingService.createNew(Number(id),Number(id_friendlyMatch)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

    editNew = (req: Request, res:Response) =>{
        const id = req.params.userID
        const key = req.params.key
 
        
        this.streamingService.updateNew(id,key).then(
            status=> res.json(status)).catch(
                error=> this.handleError(error,res)
        )
        //return res.status(200).json({"Edit":"a"})

    }

    
    getNew = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.streamingService.getNew(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
    getUSERID = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.streamingService.getUserIDforStream(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
   

}