import { Router } from 'express';




import { UserController } from './controller';
import { UserService } from '../services/user.service';




export class UserRoutes {


  static get routes(): Router {

    const router = Router();
    const coachService = new UserService();
    const controller = new UserController(coachService);

    // Definir las rutas
    router.get('/prueba', controller.prueba );
    router.get('/', controller.getAllCoaches ); // Damos todas las noticias?
    router.get('/:id', controller.getUser ); //Da una noticia especifica
    router.post('/create', controller.createCoach); // Crea una noticia
    router.put('/edit/:id', controller.editCoach); // Edita la noticia
    router.delete('/delete/:id', controller.deleteCoach); // Elimina la noticia


    return router;
  }


}