import { Request, Response } from "express";
import { CustomError,} from "../../../domain";
import { StageService } from "../../services/stages.service";
import { StageDTO } from "../../../domain/dtos/Tournament/stage/stage.dto";
import { EliminationService } from "../../services";


export class StagesController{
    constructor(public readonly stageService: StageService, public readonly eliminationService: EliminationService) {}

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
    
    createStage = (req: Request, res:Response) =>{
        //console.log(req.body)


        
        const [error,stageDTO] = StageDTO.create(req.body)
        
        if(error) return res.status(400).json({error})
            
        this.stageService.createStage(stageDTO!).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

    editStage = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) res.status(400).json({"error": "ID invalid"})

            const [error,stageDTO] = StageDTO.create(req.body)

        if(error) return res.status(400).json({error})
        this.stageService.updateStage(Number(id),stageDTO!).then(
            status=> res.json(status)).catch(
                error=> this.handleError(error,res)
        )
        //return res.status(200).json({"Edit":"a"})

    }


    

    getStageofTournament = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.stageService.getStagesofTournament(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
   

    createMatches = (req: Request, res:Response) =>{
        //console.log(req.body)
            
        this.eliminationService.createMatches(req.body).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

    getLeagueMatches = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) res.status(400).json({"error": "ID invalid"})
  
        this.eliminationService.getEliminationMatches(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

}