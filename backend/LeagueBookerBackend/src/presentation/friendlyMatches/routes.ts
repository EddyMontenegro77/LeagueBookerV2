import { Router } from 'express';



import { NewsService } from '../services';
import { FriendlyMatchController } from './controller';
import { FriendlyMatchService } from '../services/friendlymatch.service';




export class FriendlyMatchRoutes {


  static get routes(): Router {

    const router = Router();
    const friendlyService = new FriendlyMatchService();
    const controller = new FriendlyMatchController(friendlyService);

    // Definir las rutas
    router.get('/prueba', controller.prueba );
    router.get('/', controller.getAllFriendlyMatches ); // Damos todas las noticias?
    router.get('/:id', controller.getMatch ); //Da una noticia especifica
    router.post('/create', controller.createMatch); // Crea una noticia
    router.put('/edit/:id', controller.editMatch); // Edita la noticia
    router.delete('/delete/:id', controller.deleteMatch); // Elimina la noticia
    router.post('/createEvent', controller.createEvent)
    router.get('/events/:id', controller.getEventOfMatch );
    router.get('/events/:match_id/:id', controller.getEventOfTeamMatch );
    router.get('/stats/:match_id', controller.getStatsOfTeamMatch)
    router.get('/players/:team_id',controller.getPlayersOfMatch)
    router.put('/updateposition',controller.updatePosition)
    router.post('/updateStats/:id', controller.updateStats)

    return router;
  }


}