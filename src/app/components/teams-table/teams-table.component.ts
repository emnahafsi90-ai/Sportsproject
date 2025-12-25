import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TeamServiceService } from '../../services/team-service.service';

@Component({
  selector: 'app-teams-table',
  imports: [NgFor, NgIf],
  templateUrl: './teams-table.component.html',
  styleUrl: './teams-table.component.css'
})
export class TeamsTableComponent {
  teamTab: any = [];
  constructor(private router: Router,
  private teamService: TeamServiceService
){}

  ngOnInit(){
    this.teamService.getAllTeam().subscribe(
      (data) => {
        console.log("here is data", data);
        this.teamTab = data.tab;
      }
    );
  }

  deleteTeam(id:any){

    this.teamService.deleteTeam(id).subscribe(
      (reponse) => {
        console.log("here is reponse after team delete", reponse);
       
          this.teamService.getAllTeam().subscribe(
            (data) => {
              this.teamTab = data.tab;
            }
          )
      }
    );
  }


  gototEditTeam(id: any){
this.router.navigate(['editteam/' + id])
  }

  gotoInfo(id: any){
    this.router.navigate(['infoteam/' + id]);
  }

}
