import { Request, Response } from "express";
import { CustomError, PlayerDTO, RefereeDTO, } from "../../domain";

import {  RefereeService } from "../services/";


export class RefereeController{
    constructor(public readonly refereeService: RefereeService) {}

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
    
    createReferee = (req: Request, res:Response) =>{
        const [error,refereeDTO] = RefereeDTO.create(req.body)
        
        if(error) return res.status(400).json({error})
            
        this.refereeService.createReferee(refereeDTO!).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

       // return res.status(200).json({"createNew":"a"})

    }

    editReferee = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) res.status(400).json({"error": "ID invalid"})
        const [error,playerDTO] = PlayerDTO.create(req.body)
        
        if(error) return res.status(400).json({error})

        this.refereeService.updateReferee(Number(id),playerDTO).then(
            status=> res.json(status)).catch(
                error=> this.handleError(error,res)
        )
        //return res.status(200).json({"Edit":"a"})

    }

    deleteReferee = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.refereeService.deleteReferee(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )

      //  return res.status(200).json({"Delete":"a"})

    }
    
    getAllReferees = (req: Request, res:Response) =>{
        this.refereeService.getReferees().then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        

    }


    


    getReferee = (req: Request, res:Response) =>{
        const id = req.params.id 
        if(isNaN(Number(id))) return res.status(400).json({"error": "ID invalid"})
         

        this.refereeService.getReferee(Number(id)).then(
            status=> res.json(status)).catch(
                
                error=> this.handleError(error,res)
            )
        //return res.status(200).json({"Get new":"a"})

    }
   

}