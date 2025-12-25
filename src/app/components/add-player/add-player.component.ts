import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PlayerServiceService } from '../../services/player-service.service';
import { TeamServiceService } from '../../services/team-service.service';
import { NgFor } from '@angular/common';
import { BannerComponent } from "../banner/banner.component";

@Component({
  selector: 'app-add-player',
  imports: [FormsModule, NgFor, BannerComponent],
  templateUrl: './add-player.component.html',
  styleUrl: './add-player.component.css'
})
export class AddPlayerComponent {
  teamTab: any = [];
  obj: any = {}
  constructor(
    private playerService: PlayerServiceService,
    private teamService: TeamServiceService){}

    ngOnInit(){
    this.teamService.getAllTeam().subscribe(
      (data) => {
        console.log("here is data", data);
        this.teamTab = data.tab;
      }
    )
    }


  addplayer() {
    console.log("here is obj", this.obj);
    this.playerService.addPlayer(this.obj).subscribe(
      (reponse) =>{
        console.log("here is reponse",reponse);
        
      }
    );
    
  } 
}
