import { Router } from 'express';

import { TeamInvitationController } from './controller';
import { TeamInvitationService } from '../services';




export class TeamInvitationRoutes {


  static get routes(): Router {

    const router = Router();
    const teamInvitationService = new TeamInvitationService();
    const controller = new TeamInvitationController(teamInvitationService);

    // Definir las rutas
    router.get('/prueba', controller.prueba );
    router.get('/', controller.getAllInvitations ); // Damos todas las invitaciones? servira para algo?
    router.get('/:id', controller.getInvitationByID ); //Da solo la info del id de la invitacion
    router.get('/team/:id', controller.getInvitationsbyTeamID ); //Da todas las invis que realizo el equipo 
    router.get('/player/:id', controller.getInvitationsByPlayerID ); //Da todas las invis que recibio el jugador
    router.post('/create', controller.createInvitation); // Crea la invi 
    router.put('/edit/:playerid/:id', controller.editInvitation); // Editar / Confirmar o Rechazar la invi
    router.delete('/delete/:id', controller.deleteInvitation); // Elimina la invi



    return router;
  }


}