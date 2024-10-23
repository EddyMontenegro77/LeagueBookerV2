import { Request, Response } from "express";
import { CustomError, PlayerDTO, } from "../../domain";

import { PlayerService } from "../services/";


export class PlayersController{
    constructor(public readonly playerService: PlayerService) {}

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
    
    createPlayer = (req: Request, res:Response) =>{
        const [error,playerDTO] = PlayerDTO.create(req.body)
        
        if(error) return res.status(400).json({error})
            
        this.playerService.createPlayer(playerDTO!).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

    editPlayer = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) res.status(400).json({"error": "ID invalid"})
        const [error,playerDTO] = PlayerDTO.create(req.body)
        
        if(error) return res.status(400).json({error})

        this.playerService.updatePlayer(Number(id),playerDTO).then(
            status=> res.json(status)).catch(
                error=> this.handleError(error,res)
        )
        //return res.status(200).json({"Edit":"a"})

    }

    deletePlayer = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.playerService.deletePlayer(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

      //  return res.status(200).json({"Delete":"a"})

    }
    
    getAllPlayers = (req: Request, res:Response) =>{
        this.playerService.getPlayers().then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        

    }


    


    getPlayer = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.playerService.getPlayer(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
   
    searchPlayer = (req: Request, res:Response) =>{
        const id = req.params.search
        const category = req.params.category

        this.playerService.searchPlayer(id,category).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }

}