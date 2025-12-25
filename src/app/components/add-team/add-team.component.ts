import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TeamServiceService } from '../../services/team-service.service';

@Component({
  selector: 'app-add-team',
  imports: [FormsModule],
  templateUrl: './add-team.component.html',
  styleUrl: './add-team.component.css'
})
export class AddTeamComponent {
obj:any={}

constructor(private teamService: TeamServiceService){}

addteam(){
  console.log("here is obj" , this.obj);
  this.teamService.addTeam(this.obj).subscribe(
    (reponse) => {
      console.log("here is reponse BE from ading team", reponse);
    }
  );
}
}
