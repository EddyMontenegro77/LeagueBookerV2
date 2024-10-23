import { Request, Response } from "express";
import { CoachDTO, CustomError, PlayerDTO, TeamInvitationDTO, UpdateInvitationStatusDTO, } from "../../domain";

import { PlayerService } from "../services/";
import { CoachService } from "../services/";
import { TeamInvitationCoachService } from "../services/teamInvitationCoach.service";


export class CoachController{
    constructor(public readonly coachService: CoachService,private readonly coachInvitationService: TeamInvitationCoachService) {}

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

    createInvitation = (req: Request, res:Response) =>{
        //console.log(req.body)
        const [error,teamDTO] = TeamInvitationDTO.create(req.body)
        
        if(error) return res.status(400).json({error})
            
        this.coachInvitationService.createInvitation(teamDTO).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

    editInvitation = (req: Request, res:Response) =>{ 
        const id = req.params.id 
        const playerid= req.params.playerid
        if(isNaN(Number(id))) res.status(400).json({"error": "ID invalid"})
        if(isNaN(Number(playerid))) res.status(400).json({"error": "Player ID invalid"})
        const [error,updateStatus] = UpdateInvitationStatusDTO.create(req.body)

        if(error) return res.status(400).json({error})

        this.coachInvitationService.updateInvitation(Number(id),updateStatus,Number(playerid)).then(
            status=> res.json(status)).catch(
                error=> this.handleError(error,res)
        )
        //return res.status(200).json({"Edit":"a"})

    }

    deleteInvitation = (req: Request, res:Response) =>{ 
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.coachInvitationService.deleteInvitation(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

      //  return res.status(200).json({"Delete":"a"})

    }
    
    getAllInvitations = (req: Request, res:Response) =>{
        this.coachInvitationService.getInvitations().then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        

    }

    getInvitationsbyTeamID = (req: Request, res:Response) =>{ // Listado de que players hemos invitado como equipo?
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.coachInvitationService.getInvitationByTeam(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }

    getInvitationsByPlayerID = (req: Request, res:Response) =>{ // Listado de equipos que me han invitado
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.coachInvitationService.getInvitationByPlayer(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
   
    getInvitationByID = (req: Request, res:Response) =>{ //
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.coachInvitationService.getInvitation(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
    searchCoach = (req: Request, res:Response) =>{ //
        const id = req.params.search 

         

        this.coachService.searchCoach(id).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
   

}