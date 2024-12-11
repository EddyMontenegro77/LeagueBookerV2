import { Routes } from '@angular/router';
import { LoginComponent } from './views/login/login.component';
import { RegisterComponent } from './views/register/register.component';
import { HomeComponent } from './views/home/home.component';
import { TournamentsComponent } from './views/tournaments/tournaments.component';
import { TeamsComponent } from './views/teams/teams.component';
import { NewsComponent } from './views/news/news.component';
import { CreateMatchComponent } from './views/match/create-match/create-match.component';
import { CreateTournamentComponent } from './views/tournaments/create-tournament/create-tournament.component';
import { CreateTeamComponent } from './views/teams/create-team/create-team.component';
import { CalendarComponent } from './views/calendar/calendar.component';
import { ProfileComponent } from './views/profile/profile.component';
import { MatchComponent } from './views/match/match.component';
import { DetailsComponent } from './views/news/details/details.component';
import { TournamentComponent } from './views/tournaments/tournament/tournament.component';
import { TeamComponent } from './views/teams/team/team.component';
import { EditMatchComponent } from './views/match/edit-match/edit-match.component';
import { EditTournamentComponent } from './views/tournaments/edit-tournament/edit-tournament.component';
import { EditTeamComponent } from './views/teams/edit-team/edit-team.component';
import { CreateNewsComponent } from './views/news/create-news/create-news.component';
import { EditNewsComponent } from './views/news/edit-news/edit-news.component';
import { CreateStageComponent } from './views/tournaments/stage/create-stage/create-stage.component';
import { EditStageComponent } from './views/tournaments/stage/edit-stage/edit-stage.component';
import { CreateFriendlyComponent } from './views/match/create-friendly/create-friendly.component';
import { LiveStreamComponent } from './views/live-stream/live-stream.component';
import { BroadcastComponent } from './views/broadcast/broadcast.component';
import { BracketComponent } from './views/match/bracket/bracket/bracket.component';
import { guestguardGuard } from './guards/guestguard.guard';
import { authguardGuard } from './guards/authguard.guard';
import { DragndropComponent } from './views/dragndrop/dragndrop.component';
import { CalendarTournamentComponent } from './views/match/bracket/calendar-tournament/calendar-tournament.component';
import { MatchLeagueComponent } from './views/league-matches-details/league-matches-details.component';

export const routes: Routes = [
  {path:'', redirectTo:'home',pathMatch:'full'},
  {path:'home', component:HomeComponent},
  {path:'login', component:LoginComponent, canActivate: [guestguardGuard]},
  {path:'register', component:RegisterComponent, canActivate: [guestguardGuard]},
  {path:'tournaments', component:TournamentsComponent},
  {path:'teams', component:TeamsComponent},
  {path:'create/team', component:CreateTeamComponent, canActivate: [authguardGuard]},
  {path:'edit/team/:id', component:EditTeamComponent, canActivate: [authguardGuard]},
  {path:'create/tournament', component:CreateTournamentComponent, canActivate: [authguardGuard]},
  {path:'edit/tournament/:id', component:EditTournamentComponent, canActivate: [authguardGuard]},
  {path:'create/match/:id', component:CreateMatchComponent, canActivate: [authguardGuard]},
  {path:'edit/match/:id', component:EditMatchComponent, canActivate: [authguardGuard]},
  {path:'calendar', component:CalendarComponent},
  {path:'profile/:id', component:ProfileComponent},
  {path: 'match/:id', component: MatchComponent},
  {path: 'leaguematch/:id', component: MatchLeagueComponent},
  {path: 'create/friendly', component: CreateFriendlyComponent, canActivate: [authguardGuard]},
  {path: 'news/details/:id', component:DetailsComponent},
  {path: 'create/news/', component:CreateNewsComponent, canActivate: [authguardGuard]},
  {path: 'edit/news/:id', component:EditNewsComponent, canActivate: [authguardGuard]},
  {path: 'tournament/:id', component:TournamentComponent},
  {path: 'team/:id', component:TeamComponent},
  {path: 'create/stage/:id', component:CreateStageComponent, canActivate: [authguardGuard]},
  {path: 'edit/stage/:id', component:EditStageComponent, canActivate: [authguardGuard]},
  {path:'news', component:NewsComponent},
  {path: 'stream/:id', component:LiveStreamComponent},
  {path: 'bracket/:id', component:BracketComponent},
  {path: 'calendarTournament/:id', component:CalendarTournamentComponent},
  {path: 'broadcast/:id', component:BroadcastComponent, canActivate: [authguardGuard]},
  {path: 'create/news', component:CreateNewsComponent, canActivate: [authguardGuard]},
  {path: 'edit/news/:id', component:CreateNewsComponent, canActivate: [authguardGuard]},
  {path: 'news/details/:id', component:CreateNewsComponent},
  {path: 'dragndrop', component:DragndropComponent},
  { path: '**', redirectTo: 'home' },
];
