import { Router } from 'express';

import { TeamsController } from './controller';
import { TeamsService } from '../services';




export class TeamsRoutes {


  static get routes(): Router {

    const router = Router();
    const teamService = new TeamsService();
    const controller = new TeamsController(teamService);

    // Definir las rutas
    router.get('/prueba', controller.prueba );
    router.get('/', controller.getAllTeams ); // Damos todas las noticias?
    router.get('/:id', controller.getTeam ); //Da una noticia especifica
    router.post('/create', controller.createTeam); // Crea una noticia
    router.put('/edit/:id', controller.editTeam); // Edita la noticia
    router.delete('/delete/:id', controller.deleteTeam); // Elimina la noticia
    router.get('/search/:search',controller.searchTeams)
    router.get('/search/:search/:category',controller.searchTeamsCategory)

    return router;
  }


}