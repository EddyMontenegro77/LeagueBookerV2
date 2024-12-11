import { Router } from 'express';
import { StageService } from '../../services/stages.service';
import { StagesController } from './controller';
import { EliminationService } from '../../services';






export class EliminationRoutes {


  static get routes(): Router {

    const router = Router();
    const stageService = new StageService();
    const eliminationService = new EliminationService()
    const controller = new StagesController(stageService,eliminationService);

    // Definir las rutas
    router.get('/prueba', controller.prueba );

    router.get('/:id', controller.getStageofTournament ); //Da una noticia especifica
    router.post('/create', controller.createStage); // Crea una noticia
    router.put('/edit/:id', controller.editStage); // Edita la noticia
    router.post('/createMatches', controller.createMatches)
    router.get('/matches/:id',  controller.getLeagueMatches); 

    return router;
  }


}