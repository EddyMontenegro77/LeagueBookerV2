import { Request, Response } from "express";
import { CustomError, NewDTO, TournamentDTO} from "../../domain";
import {  TournamentService } from "../services";


export class TournamentController{
    constructor(public readonly tournamentService: TournamentService) {}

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
    
    createTournament = (req: Request, res:Response) =>{
        //console.log(req.body)
        const [error,tournamentDTO] = TournamentDTO.create(req.body)
        
        if(error) return res.status(400).json({error})
            
        this.tournamentService.createTournament(tournamentDTO!).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

    editTournament = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) res.status(400).json({"error": "ID invalid"})
        const [error,tournamentDTO] = TournamentDTO.create(req.body)
        if(error) return res.status(400).json({error})
        this.tournamentService.updateTournament(Number(id),tournamentDTO!).then(
            status=> res.json(status)).catch(
                error=> this.handleError(error,res)
        )
        //return res.status(200).json({"Edit":"a"})

    }

    deleteTournament = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.tournamentService.deleteTournament(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

      //  return res.status(200).json({"Delete":"a"})

    }
    
    getAllTournamets = (req: Request, res:Response) =>{
        this.tournamentService.getTournaments().then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        

    }

    getTournament = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.tournamentService.getTournament(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }

    searchTournaments = (req: Request, res:Response) =>{
        const id = req.params.search
         
        this.tournamentService.searchTournaments(id).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
   

}