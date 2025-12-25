import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PlayerServiceService } from '../../services/player-service.service';

@Component({
  selector: 'app-players-table',
  imports: [NgFor],
  templateUrl: './players-table.component.html',
  styleUrl: './players-table.component.css'
})
export class PlayersTableComponent {
  playerTab: any = [];
  constructor(private router: Router,
    private playerServive: PlayerServiceService
  ) { }
  ngOnInit() {
    this.playerServive.getAllPlayer().subscribe(
      (data) =>{
        console.log("here is data",data);
        this.playerTab = data.tab
      }
    );
  }

  
  deletePlayer(id: any){
    this.playerServive.deletePlayer(id).subscribe(
      (reponse) => {
        console.log("here is reponse after player delete" , reponse);
        if (reponse.isDeleted) {
          this.playerServive.getAllPlayer().subscribe(
            (data) => {
              this.playerTab = data.tab;
            }
          )
        }
        
      }
    );
    

  }
  gotoEditPlayer(id: any){
    this.router.navigate(['editplayer/' + id]);
  }
}
