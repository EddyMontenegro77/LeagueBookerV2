import { Request, Response } from "express";
import { CustomError,TeamDTO, TeamInvitationDTO, TournamentInvitationDTO, UpdateInvitationStatusDTO, UpdateTournamentInvitationStatusDTO} from "../../domain";
import {  TeamInvitationService, TournamentInvitationService} from "../services";


export class TournamentInvitationController{
    constructor(public readonly tournamentInvitationService: TournamentInvitationService) {}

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
        const [error,teamDTO] = TournamentInvitationDTO.create(req.body)
        
        if(error) return res.status(400).json({error})
            
        this.tournamentInvitationService.createInvitation(teamDTO).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

    editInvitation = (req: Request, res:Response) =>{ 
        const id = req.params.id 
        const teamid= req.params.teamid
        if(isNaN(Number(id))) res.status(400).json({"error": "ID invalid"})
        if(isNaN(Number(teamid))) res.status(400).json({"error": "Player ID invalid"})
        
        const [error,updateStatus] = UpdateTournamentInvitationStatusDTO.create(req.body)

        if(error) return res.status(400).json({error})

        this.tournamentInvitationService.updateInvitation(Number(id),updateStatus,Number(teamid)).then(
            status=> res.json(status)).catch(
                error=> this.handleError(error,res)
        )
        //return res.status(200).json({"Edit":"a"})

    }

    deleteInvitation = (req: Request, res:Response) =>{ 
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.tournamentInvitationService.deleteInvitation(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

      //  return res.status(200).json({"Delete":"a"})

    }
    
    getAllInvitations = (req: Request, res:Response) =>{
        this.tournamentInvitationService.getInvitations().then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        

    }

    getInvitationsbyTeamID = (req: Request, res:Response) =>{ // Listado de que players hemos invitado como equipo?
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.tournamentInvitationService.getInvitationByTeam(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
    getInvitationsbyOwnerId= (req: Request, res:Response) =>{ // Listado de que players hemos invitado como equipo?
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.tournamentInvitationService.getInvitationByOwner(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }

    getInvitationsByTournamentID = (req: Request, res:Response) =>{ // Listado de equipos que me han invitado
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.tournamentInvitationService.getInvitationByTournament(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
   
    getInvitationByID = (req: Request, res:Response) =>{ //
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.tournamentInvitationService.getInvitation(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
   

}