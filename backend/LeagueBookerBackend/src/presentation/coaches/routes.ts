import { Router } from 'express';



import { CoachService, NewsService, PlayerService } from '../services';
import { CoachController } from './controller';
import { TeamInvitationCoachService } from '../services/teamInvitationCoach.service';




export class CoachRoutes {


  static get routes(): Router {

    const router = Router();
    const coachService = new CoachService();
    const coachInvit = new TeamInvitationCoachService()
    const controller = new CoachController(coachService,coachInvit);

    // 
    router.get('/prueba', controller.prueba );
    router.get('/', controller.getAllCoaches ); // Damos todas las noticias?
    router.get('/:id', controller.getCoach ); //Da una noticia especifica
    router.post('/create', controller.createCoach); // Crea una noticia
    router.put('/edit/:id', controller.editCoach); // Edita la noticia
    router.delete('/delete/:id', controller.deleteCoach); // Elimina la noticia

    router.get('/invitation', controller.getAllInvitations ); // Damos todas las invitaciones? servira para algo?
    router.get('/invitation/:id', controller.getInvitationByID ); //Da solo la info del id de la invitacion
    router.get('/team/:id', controller.getInvitationsbyTeamID ); //Da todas las invis que realizo el equipo 
    router.get('/coach/:id', controller.getInvitationsByPlayerID ); //Da todas las invis que recibio el jugador
    router.post('/invitation/create', controller.createInvitation); // Crea la invi 
    router.put('/edit/:playerid/:id', controller.editInvitation); // Editar / Confirmar o Rechazar la invi
    router.delete('/delete/:id', controller.deleteInvitation); // Elimina la invi
    router.get('/search/:search/',controller.searchCoach)

    return router;
  }


}