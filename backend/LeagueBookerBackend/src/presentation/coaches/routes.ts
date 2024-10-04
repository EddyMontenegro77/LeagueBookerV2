import { Router } from 'express';



import { CoachService, NewsService, PlayerService } from '../services';
import { CoachController } from './controller';




export class CoachRoutes {


  static get routes(): Router {

    const router = Router();
    const coachService = new CoachService();
    const controller = new CoachController(coachService);

    // Definir las rutas
    router.get('/prueba', controller.prueba );
    router.get('/', controller.getAllCoaches ); // Damos todas las noticias?
    router.get('/:id', controller.getCoach ); //Da una noticia especifica
    router.post('/create', controller.createCoach); // Crea una noticia
    router.put('/edit/:id', controller.editCoach); // Edita la noticia
    router.delete('/delete/:id', controller.deleteCoach); // Elimina la noticia


    return router;
  }


}