import { Component } from '@angular/core';
import { BlogComponent } from '../blog/blog.component';
import { CupEventsComponent } from '../cup-events/cup-events.component';
import { MatchesComponent } from '../matches/matches.component';
import { NewsComponent } from '../news/news.component';
import { ResultComponent } from '../result/result.component';
import { StandingsComponent } from '../standings/standings.component';

@Component({
  selector: 'app-home',
  imports: [CupEventsComponent,BlogComponent,NewsComponent,StandingsComponent,ResultComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  matchesObj:any={ id: 1, scoreOne: 1, scoreTow: 2, teamOne: "FC", teamTow: "HNC"}
}

