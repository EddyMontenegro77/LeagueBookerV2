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
 
    router.post('/create', controller.createLeagueMatches); 
    router.get('/:id',  controller.getLeagueMatches); 
    router.get('/match/:id',  controller.getMatch); 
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