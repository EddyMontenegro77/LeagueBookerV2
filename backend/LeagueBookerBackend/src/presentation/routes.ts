import { Router } from 'express';
import { AuthRoutes } from './auth/routes';

import { FileUploadRoutes } from './file-upload/routes';

import { ImageRoutes } from './images/routes';
import { NewsRoutes } from './news/routes';
import { TeamsRoutes } from './teams/routes';
import { TournamentRoutes } from './tournaments/routes';
import { StageRoutes } from './tournaments/stages/routes';
import { FriendlyMatchRoutes } from './friendlyMatches/routes';
import { PlayersRoutes } from './players/routes';
import { CoachRoutes } from './coaches/routes';
import { RefereesRoutes } from './referees/routes';
import { TeamInvitationRoutes } from './team_invitations/routes';
import { TournamentInvitationRoutes } from './tournament_invitation/routes';
import { LeagueRoutes } from './tournaments/league/routes';
import { UserRoutes } from './users/routes';
import { StreamingrRoutes } from './Streaming/routes';
import { EliminationRoutes } from './tournaments/elimination/routes';

export class AppRoutes {


  static get routes(): Router {

    const router = Router();
    
    // Definir las rutas
    router.use('/api/auth', AuthRoutes.routes );
    router.use('/api/upload', FileUploadRoutes.routes );
    router.use('/api/images', ImageRoutes.routes );
    router.use('/api/news', NewsRoutes.routes);
    router.use('/api/teams', TeamsRoutes.routes);
    router.use('/api/tournaments', TournamentRoutes.routes)
    router.use('/api/stage',StageRoutes.routes)
    router.use('/api/friendlymatch',FriendlyMatchRoutes.routes)
    router.use('/api/users', UserRoutes.routes )
    router.use('/api/players', PlayersRoutes.routes )
    router.use('/api/coaches', CoachRoutes.routes )
    router.use('/api/referees', RefereesRoutes.routes )
    router.use('/api/teaminvitation', TeamInvitationRoutes.routes )
    router.use('/api/tournamentinvitation', TournamentInvitationRoutes.routes )
    router.use('/api/league', LeagueRoutes.routes )
    router.use('/api/elimination', EliminationRoutes.routes )
    router.use('/api/streaming', StreamingrRoutes.routes )

    return router;
  }


}