import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { getfromls } from '../../shared/generated';
import { PlayerServiceService } from '../../services/player-service.service';

@Component({
  selector: 'app-edit-player',
  imports: [FormsModule],
  templateUrl: './edit-player.component.html',
  styleUrl: './edit-player.component.css'
})
export class EditPlayerComponent {
  obj: any = {};
  constructor(private activedRoute: ActivatedRoute,
    private router: Router,
   private playerService: PlayerServiceService) { }
  
  ngOnInit() {
    let id = this.activedRoute.snapshot.params['id'];
    this.playerService.getPlayerById(id).subscribe(
      (data) =>{
        console.log("here is data",data);
        this.obj = data.obj;
        
      }
    );
    // let player = getfromls("playerTab");
    // for (let i = 0; i < player.length; i++) {
    //   if (player[i].id == id) {
    //     this.obj = player[i];
    //     break;
    //   }
    // }
  }
  Editplayer(){
    console.log("here is", this.obj);
    this.playerService.editPlayer(this.obj).subscribe(
      (reponse) =>{
        console.log("here is reponse",reponse);
            this.router.navigate(['admin']);
      }
    );
    // let player = getfromls("playerTab");
    // for (let i = 0; i < player.length; i++) {
    //   if (player[i].id == this.obj.id) {
    //     player[i] = this.obj;
    //     break;
    //   }
    // }
    // localStorage.setItem("playerTab",JSON.stringify(player));
  }
}
