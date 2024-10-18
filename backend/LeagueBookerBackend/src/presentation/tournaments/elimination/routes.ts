import { Router } from 'express';
import { StageService } from '../../services/stages.service';
import { StagesController } from './controller';






export class EliminationRoutes {


  static get routes(): Router {

    const router = Router();
    const stageService = new StageService();
    const controller = new StagesController(stageService);

    // Definir las rutas
    router.get('/prueba', controller.prueba );

    router.get('/:id', controller.getStageofTournament ); //Da una noticia especifica
    router.post('/create', controller.createStage); // Crea una noticia
    router.put('/edit/:id', controller.editStage); // Edita la noticia


    

    return router;
  }


}