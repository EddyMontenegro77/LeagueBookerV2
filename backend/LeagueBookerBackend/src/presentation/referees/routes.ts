import { Router } from 'express';



import {RefereeService } from '../services';
import {  RefereeController } from './controller';




export class RefereesRoutes {


  static get routes(): Router {

    const router = Router();
    const refereeService = new RefereeService();
    const controller = new RefereeController(refereeService);

    // Definir las rutas
    router.get('/prueba', controller.prueba );
    router.get('/', controller.getAllReferees ); 
    router.get('/:id', controller.getReferee ); 
    router.post('/create', controller.createReferee); 
    router.put('/edit/:id', controller.editReferee); 
    router.delete('/delete/:id', controller.deleteReferee); 



    return router;
  }


}