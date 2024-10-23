import { Router } from 'express';
import { TournamentService } from '../services';
import { TournamentController } from './controller';




export class TournamentRoutes {


  static get routes(): Router {

    const router = Router();
    const tournamentService = new TournamentService();
    const controller = new TournamentController(tournamentService);

    // Definir las rutas
    router.get('/prueba', controller.prueba );
    router.get('/', controller.getAllTournamets ); // Damos todas las noticias?
    router.get('/:id', controller.getTournament ); //Da una noticia especifica
    router.post('/create', controller.createTournament); // Crea una noticia
    router.put('/edit/:id', controller.editTournament); // Edita la noticia
    router.delete('/delete/:id', controller.deleteTournament); // Elimina la noticia
    router.get('/search/:search',controller.searchTournaments)
    

    return router;
  }


}