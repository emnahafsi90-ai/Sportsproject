import { Routes } from '@angular/router';
import { AddMatchesComponent } from './components/add-matches/add-matches.component';
import { AddPlayerComponent } from './components/add-player/add-player.component';
import { AddTeamComponent } from './components/add-team/add-team.component';
import { AdminComponent } from './components/admin/admin.component';
import { EditMatcheComponent } from './components/edit-matche/edit-matche.component';
import { EditPlayerComponent } from './components/edit-player/edit-player.component';
import { EditTeamComponent } from './components/edit-team/edit-team.component';
import { HomeComponent } from './components/home/home.component';
import { InfoTeamComponent } from './components/info-team/info-team.component';
import { LoginComponent } from './components/login/login.component';
import { MatchInfo7Component } from './components/match-info7/match-info7.component';
import { MatchesComponent } from './components/matches/matches.component';
import { SignupComponent } from './components/signup/signup.component';
import { SearchComponent } from './components/search/search.component';
import { StadiumComponent } from './components/stadium/stadium.component';
import { AddStadiumComponent } from './components/add-stadium/add-stadium.component';
import { ProfileComponent } from './components/profile/profile.component';
import { WeatherComponent } from './components/weather/weather.component';

export const routes: Routes = [
// http://localhost:4200 => home will be display
{path: "" , component: HomeComponent},
{path: "signin" , component: LoginComponent},
{path: "signup" , component: SignupComponent},
{path: "signupAdmin" , component: SignupComponent},
{path: "addmatch" , component: AddMatchesComponent},
{path: "addteams" , component: AddTeamComponent},
{path: "admin" , component: AdminComponent},
{path: "matche", component:MatchesComponent},
{path: "player", component:AddPlayerComponent},
// path parametrer 
//  matchinfo/param (parameter)
// matchinfo/:id    matchinfo/14
{path: "matchinfo/:id", component:MatchInfo7Component},
{path: "editmatch/:id", component:EditMatcheComponent},
{path: "infoteam/:id", component:InfoTeamComponent},
{path: "editteam/:id", component:EditTeamComponent},
{path: "editplayer/:id", component:EditPlayerComponent},
{path: "sarch", component:SearchComponent},
{path: "stadium", component:StadiumComponent},
{path: "addstadium", component:AddStadiumComponent},
{path: "editstadium/:id", component:AddStadiumComponent},
{path: "profile/:id", component:ProfileComponent},
{path: "weather", component:WeatherComponent},

];
