import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NewsComponent } from '../news/news.component';
import { TeamServiceService } from '../../services/team-service.service';

@Component({
  selector: 'app-info-team',
  imports: [NewsComponent],
  templateUrl: './info-team.component.html',
  styleUrl: './info-team.component.css'
})
export class InfoTeamComponent {
  foundTeam: any ={} ;
constructor(
  private activedRouter : ActivatedRoute,
  private teamService: TeamServiceService){}
  ngOnInit(){
    let id= this.activedRouter.snapshot.params['id'];
    this.teamService.getTeamById(id).subscribe(
      (data) => {
        console.log("here is data",data);
        this.foundTeam = data.obj;
        
      }
    );
  }
}
