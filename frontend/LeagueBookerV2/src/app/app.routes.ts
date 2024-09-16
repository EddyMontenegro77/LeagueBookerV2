import { Routes } from '@angular/router';
import { LoginComponent } from './views/login/login.component';
import { RegisterComponent } from './views/register/register.component';
import { HomeComponent } from './views/home/home.component';
import { TournamentsComponent } from './views/tournaments/tournaments.component';
import { TeamsComponent } from './views/teams/teams.component';
import { NewsComponent } from './views/news/news.component';
import { CreateMatchComponent } from './views/create-match/create-match.component';
import { CreateTournamentComponent } from './views/create-tournament/create-tournament.component';
import { CreateTeamComponent } from './views/create-team/create-team.component';
import { CalendarComponent } from './views/calendar/calendar.component';
import { ProfileComponent } from './views/profile/profile.component';
import { MatchComponent } from './views/match/match.component';
import { DetailsComponent } from './views/news/details/details.component';

export const routes: Routes = [
  {path:'', redirectTo:'home',pathMatch:'full'},
  {path:'home', component:HomeComponent},
  {path:'login', component:LoginComponent},
  {path:'register', component:RegisterComponent},
  {path:'tournaments', component:TournamentsComponent},
  {path:'teams', component:TeamsComponent},
  {path:'create/team', component:CreateTeamComponent},
  {path:'create/tournament', component:CreateTournamentComponent},
  {path:'create/match', component:CreateMatchComponent},
  {path:'calendar', component:CalendarComponent},
  {path:'profile', component:ProfileComponent},
  {path: 'match/:id', component: MatchComponent},
  {path: 'news/details/:id', component:DetailsComponent},
  {path:'news', component:NewsComponent}
];
