import { Router } from 'express';
import { StageService } from '../../services/stages.service';
import { LeagueController } from './controller';
import { LeagueService } from '../../services/league.service';






export class LeagueRoutes {


  static get routes(): Router {

    const router = Router();
    const leagueService = new LeagueService();
    const controller = new LeagueController(leagueService);

    // Definir las rutas
    router.get('/prueba', controller.prueba );
 
    router.post('/create', controller.createLeagueMatches); // Crea los valores?
    router.get('/:id',  controller.getLeagueMatches); // Obtiene los valores?



    

    return router;
  }


}