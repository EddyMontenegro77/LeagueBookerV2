import { Request, Response } from "express";
import { CustomError, NewDTO, PlayerDTO, TeamDTO} from "../../domain";
import {  TeamsService } from "../services";


export class TeamsController{
    constructor(public readonly teamService: TeamsService) {}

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
    
    createTeam = (req: Request, res:Response) =>{
        //console.log(req.body)
        const [error,teamDTO] = TeamDTO.create(req.body)
        
        if(error) return res.status(400).json({error})
            
        this.teamService.createTeam(teamDTO).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

    editTeam = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) res.status(400).json({"error": "ID invalid"})

        const [error,teamDTO] = TeamDTO.create(req.body)

        if(error) return res.status(400).json({error})

        this.teamService.updateTeam(Number(id),teamDTO).then(
            status=> res.json(status)).catch(
                error=> this.handleError(error,res)
        )
        //return res.status(200).json({"Edit":"a"})

    }

    deleteTeam = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.teamService.deleteTeam(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

      //  return res.status(200).json({"Delete":"a"})

    }
    
    getAllTeams = (req: Request, res:Response) =>{
        this.teamService.getTeams().then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        

    }

    getTeam = (req: Request, res:Response) =>{
        const id = req.params.id 


        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.teamService.getTeam(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }

    searchTeams = (req: Request, res:Response) =>{
        const id = req.params.search

        this.teamService.searchTeams(id).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
    searchTeamsCategory =(req: Request, res:Response) =>{
        const id = req.params.search
        const category = req.params.category
        this.teamService.searchTeamsCategory(id,category).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
   

}