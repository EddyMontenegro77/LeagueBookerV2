import { Request, Response } from "express";
import { CustomError,} from "../../../domain";
import { StageDTO } from "../../../domain/dtos/Tournament/stage/stage.dto";
import { LeagueService } from "../../services/league.service";
import { CreateLeaguenDTO } from "../../../domain/dtos/Tournament/LeagueTournament/create.league.dto";


export class LeagueController{
    constructor(public readonly leagueService: LeagueService) {}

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
    
    createLeagueMatches = (req: Request, res:Response) =>{
        const [error,stageDTO] = CreateLeaguenDTO.create(req.body)
        
        if(error) return res.status(400).json({error})
            
        this.leagueService.createLeague(stageDTO!).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

    getLeagueMatches = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) res.status(400).json({"error": "ID invalid"})
  
        this.leagueService.getLeagueMatches(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }


    


   

}