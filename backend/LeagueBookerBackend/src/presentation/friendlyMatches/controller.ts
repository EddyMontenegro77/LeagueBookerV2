import { Request, Response } from "express";
import { CustomError, FriendlyMatchEventDTO} from "../../domain";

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
    createEvent = (req: Request, res:Response) =>{
        const [error,friendlyMatchDTO] = FriendlyMatchEventDTO.create(req.body)
        
        if(error) return res.status(400).json({error})
            
        this.friendlyMatchService.createEvent(friendlyMatchDTO!).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

    getEventOfMatch = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.friendlyMatchService.getEventsOfTheMatch(Number(id)).then(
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

        this.friendlyMatchService.getEventsofTeam(Number(id),Number(match_id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
    
    getStatsOfTeamMatch = (req: Request, res:Response) =>{
 
        const match_id = req.params.match_id

        if(isNaN(Number(match_id))) return res.status(400).json({"error": "MatchID invalid"})

        this.friendlyMatchService.getStatsofTeam(Number(match_id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }

    getPlayersOfMatch = (req: Request, res:Response) =>{
 
        const team_id = req.params.team_id

        if(isNaN(Number(team_id))) return res.status(400).json({"error": "TeamID invalid"})

        this.friendlyMatchService.getPlayersOfMatch(Number(team_id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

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

    updatePosition =(req: Request, res:Response) =>{
        //const id = req.params.id 
        const data = req.body
       // if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.friendlyMatchService.updatePositionPlayers(data).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
    }

    updateStats =(req: Request, res:Response) =>{
        const id = req.params.id 
        const data = req.body
        
       // if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.friendlyMatchService.updatePossession(data, Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
    }

   
   

}