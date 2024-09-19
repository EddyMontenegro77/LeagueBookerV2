import { Router } from 'express';



import { envs } from '../../config';
import { NewsService } from '../services';
import { NewsController } from './controller';




export class NewsRoutes {


  static get routes(): Router {

    const router = Router();
    const newsServices = new NewsService();
    const controller = new NewsController(newsServices);

    // Definir las rutas
    router.get('/prueba', controller.prueba );
    router.get('/', controller.getAllNews ); // Damos todas las noticias?
    router.get('/featured', controller.getFeaturedNews ); 
    router.get('/normal', controller.getNormalNews ); 
    router.get('/:id', controller.getNew ); //Da una noticia especifica
    router.post('/create', controller.createNew); // Crea una noticia
    router.put('/edit/:id', controller.editNew); // Edita la noticia
    router.delete('/delete/:id', controller.deleteNew); // Elimina la noticia



    return router;
  }


}