import { Request, Response } from "express";
import { CustomError, FriendlyMatchEventDTO,} from "../../../domain";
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

    getMatch = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.leagueService.getFriendlyMatch(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }

    updatePosition =(req: Request, res:Response) =>{
        //const id = req.params.id 
        const data = req.body
       // if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.leagueService.updatePositionPlayers(data).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
    }

    updateStats =(req: Request, res:Response) =>{
        const id = req.params.id 
        const data = req.body
        
       // if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.leagueService.updatePossession(data, Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
    }

    createEvent = (req: Request, res:Response) =>{
        const [error,friendlyMatchDTO] = FriendlyMatchEventDTO.create(req.body)
        
        if(error) return res.status(400).json({error})
            
        this.leagueService.createEvent(friendlyMatchDTO!).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

    getEventOfMatch = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.leagueService.getEventsOfTheMatch(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
    getEventOfTeamMatch = (req: Request, res:Response) =>{
        const id = req.params.id 
        const match_id = req.params.match_id
        if(isNaN(Number(id))) return res.status(400).json({"error": "TeamID invalid"})
        if(isNaN(Number(match_id))) return res.status(400).json({"error": "MatchID invalid"})

        this.leagueService.getEventsofTeam(Number(id),Number(match_id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
    
    getStatsOfTeamMatch = (req: Request, res:Response) =>{
 
        const match_id = req.params.match_id

        if(isNaN(Number(match_id))) return res.status(400).json({"error": "MatchID invalid"})

        this.leagueService.getStatsofTeam(Number(match_id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }

    getPlayersOfMatch = (req: Request, res:Response) =>{
 
        const team_id = req.params.team_id

        if(isNaN(Number(team_id))) return res.status(400).json({"error": "TeamID invalid"})

        this.leagueService.getPlayersOfMatch(Number(team_id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }

    


   

}