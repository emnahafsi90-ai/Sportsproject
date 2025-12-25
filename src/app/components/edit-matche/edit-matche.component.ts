import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatchService } from '../../services/match.service';

@Component({
  selector: 'app-edit-matche',
  imports: [FormsModule],
  templateUrl: './edit-matche.component.html',
  styleUrl: './edit-matche.component.css'
})
export class EditMatcheComponent {
obj:any ={};

  constructor(private activedRouter: ActivatedRoute, 
    private router:Router,
  private matchService:MatchService){}
ngOnInit(){
      // get id from path 
      let id = this.activedRouter.snapshot.params['id'];
      this.matchService.getMatchById(id).subscribe(
        (data) =>{
          console.log("here is data",data);
          this.obj = data.obj;          
        }
      );
      
}
Editmatch(){

  console.log("heres is " ,this.obj);
  this.matchService.editMatch(this.obj).subscribe(
    (reponse) =>{
      console.log("here is reponse", reponse);
        this.router.navigate(["admin"]);
    }
  );

}
}
