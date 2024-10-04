import { Request, Response } from "express";
import { CustomError,TeamDTO, TeamInvitationDTO, UpdateInvitationStatusDTO} from "../../domain";
import {  TeamInvitationService} from "../services";


export class TeamInvitationController{
    constructor(public readonly teamInvitationService: TeamInvitationService) {}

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
    
    createInvitation = (req: Request, res:Response) =>{
        //console.log(req.body)
        const [error,teamDTO] = TeamInvitationDTO.create(req.body)
        
        if(error) return res.status(400).json({error})
            
        this.teamInvitationService.createInvitation(teamDTO).then(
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

        this.teamInvitationService.updateInvitation(Number(id),updateStatus,Number(playerid)).then(
            status=> res.json(status)).catch(
                error=> this.handleError(error,res)
        )
        //return res.status(200).json({"Edit":"a"})

    }

    deleteInvitation = (req: Request, res:Response) =>{ 
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.teamInvitationService.deleteInvitation(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

      //  return res.status(200).json({"Delete":"a"})

    }
    
    getAllInvitations = (req: Request, res:Response) =>{
        this.teamInvitationService.getInvitations().then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        

    }

    getInvitationsbyTeamID = (req: Request, res:Response) =>{ // Listado de que players hemos invitado como equipo?
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.teamInvitationService.getInvitationByTeam(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }

    getInvitationsByPlayerID = (req: Request, res:Response) =>{ // Listado de equipos que me han invitado
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.teamInvitationService.getInvitationByPlayer(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
   
    getInvitationByID = (req: Request, res:Response) =>{ //
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.teamInvitationService.getInvitation(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
   

}