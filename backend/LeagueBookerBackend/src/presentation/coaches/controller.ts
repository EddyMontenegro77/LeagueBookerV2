import { Request, Response } from "express";
import { CoachDTO, CustomError, PlayerDTO, } from "../../domain";

import { PlayerService } from "../services/";
import { CoachService } from "../services/";


export class CoachController{
    constructor(public readonly coachService: CoachService) {}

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
    
    createCoach = (req: Request, res:Response) =>{
        const [error,coachDTO] = CoachDTO.create(req.body)
        
        if(error) return res.status(400).json({error})
            
        this.coachService.createCoach(coachDTO!).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

    editCoach = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) res.status(400).json({"error": "ID invalid"})
        const [error,playerDTO] = PlayerDTO.create(req.body)
        
        if(error) return res.status(400).json({error})

        this.coachService.updateCoach(Number(id),playerDTO).then(
            status=> res.json(status)).catch(
                error=> this.handleError(error,res)
        )
        //return res.status(200).json({"Edit":"a"})

    }

    deleteCoach = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.coachService.deleteCoach(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

      //  return res.status(200).json({"Delete":"a"})

    }
    
    getAllCoaches = (req: Request, res:Response) =>{
        this.coachService.getCoaches().then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        

    }


    


    getCoach = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.coachService.getCoach(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
   

}