import { Router } from 'express';



import { NewsService, PlayerService } from '../services';
import { PlayersController } from './controller';




export class PlayersRoutes {


  static get routes(): Router {

    const router = Router();
    const playerService = new PlayerService();
    const controller = new PlayersController(playerService);

    // Definir las rutas
    router.get('/prueba', controller.prueba );
    router.get('/', controller.getAllPlayers ); // Damos todas las noticias?
    router.get('/:id', controller.getPlayer ); //Da una noticia especifica
    router.post('/create', controller.createPlayer); // Crea una noticia
    router.put('/edit/:id', controller.editPlayer); // Edita la noticia
    router.delete('/delete/:id', controller.deletePlayer); // Elimina la noticia
    router.get('/search/:search/:category',controller.searchPlayer)


    return router;
  }


}