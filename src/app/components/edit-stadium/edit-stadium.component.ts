import { Component } from '@angular/core';
import { ActivatedRoute,  Router } from '@angular/router';
import { StadiumService } from '../../services/stadium.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-stadium',
  imports: [FormsModule],
  templateUrl: './edit-stadium.component.html',
  styleUrl: './edit-stadium.component.css'
})
export class EditStadiumComponent {
 obj: any ={};
 constructor (
  private activedRouter: ActivatedRoute,
  private stadiumService: StadiumService,
  private route: Router
 ){}

 ngOnInit(){
  // Get Id From Path
  let id = this.activedRouter.snapshot.params['id']
  this.stadiumService.getStadiumById(id).subscribe(
    (data) =>{
      console.log("here is data", data);
      this.obj = data.obj;
    }
  )
 }
 EditStadium(){
  console.log("here is obj", this.obj);
  this.stadiumService.editStadium(this.obj).subscribe(
    (data) =>{
      console.log("here is data", data);
      this.route.navigate(["admin"]);
    }
  )
 }
}
