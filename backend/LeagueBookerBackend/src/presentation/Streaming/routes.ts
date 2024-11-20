import { Router } from 'express';



import { NewsService, StreamingService } from '../services';
import { StreamingController } from './controller';




export class StreamingrRoutes {


  static get routes(): Router {

    const router = Router();
    const newsServices = new StreamingService();
    const controller = new StreamingController(newsServices);

    // Definir las rutas
    router.get('/prueba', controller.prueba );
    router.get('/:id', controller.getNew ); //Da una noticia especifica
    router.get('/watch/:id', controller.getUSERID ); //Da una noticia especifica
    router.get('/createCredentials/:id/:id_friendlyMatch', controller.createNew); // Crea una noticia
    router.get('/verify-credentials/:userID/:key', controller.editNew); // Edita la noticia




    return router;
  }


}