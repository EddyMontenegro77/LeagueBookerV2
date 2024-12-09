import { Router } from 'express';

import { TournamentInvitationController } from './controller';
import { TournamentInvitationService } from '../services';





export class TournamentInvitationRoutes {


  static get routes(): Router {

    const router = Router();
    const tournamentInvitationService = new TournamentInvitationService();
    const controller = new TournamentInvitationController(tournamentInvitationService);

    // Definir las rutas
    router.get('/prueba', controller.prueba );
    router.get('/', controller.getAllInvitations ); // Damos todas las invitaciones? servira para algo?
    router.get('/:id', controller.getInvitationByID ); //Da solo la info del id de la invitacion
    router.get('/team/:id', controller.getInvitationsbyTeamID ); //Da todas las invis que realizo el equipo 
    router.get('/tournament/:id', controller.getInvitationsByTournamentID ); //Da todas las invis que recibio el jugador
    router.post('/create', controller.createInvitation); // Crea la invi 
    router.put('/edit/:teamid/:id', controller.editInvitation); // Editar / Confirmar o Rechazar la invi
    router.get('/owner/:id', controller.getInvitationsbyOwnerId)
    router.delete('/delete/:id', controller.deleteInvitation); // Elimina la invi



    return router;
  }


}