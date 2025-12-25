import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { getfromls } from '../../shared/generated';
import { TeamServiceService } from '../../services/team-service.service';

@Component({
  selector: 'app-edit-team',
  imports: [FormsModule],
  templateUrl: './edit-team.component.html',
  styleUrl: './edit-team.component.css'
})
export class EditTeamComponent {
obj: any = {};

constructor(private activedRoute: ActivatedRoute, 
  private route: Router,
  private teamService: TeamServiceService  ){}

ngOnInit(){
  let id= this.activedRoute.snapshot.params['id'];
  this.teamService.getTeamById(id).subscribe(
    (data) => {
      console.log("here is data",data);
      this.obj = data.obj;
    }
  );
  
}

editteam(){
  // let team = getfromls("teamTab");
  console.log("here is ",this.obj);
  
  this.teamService.editTeam(this.obj).subscribe(
    (reponse) =>{
      console.log("here is reponse",reponse);
          this.route.navigate(['admin']);
    }
  );
}
}
