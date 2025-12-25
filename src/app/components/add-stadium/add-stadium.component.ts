import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StadiumService } from '../../services/stadium.service';
import { TeamServiceService } from '../../services/team-service.service';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-add-stadium',
  imports: [FormsModule,NgFor],
  templateUrl: './add-stadium.component.html',
  styleUrl: './add-stadium.component.css'
})
export class AddStadiumComponent {
obj: any ={};
teamTab: any =[];

constructor(
  private stadiumService: StadiumService,
  private teamService: TeamServiceService){}

ngOnInit(){
  this.teamService.getAllTeam().subscribe(
 (data)=>{
  console.log("here is data",data);
  this.teamTab = data.tab;
 }
  )
}

stadium(){
  console.log("here is obj", this.obj);
  this.stadiumService.addStadium(this.obj).subscribe(
    (data) =>{
      console.log("here is data", data);   
    }
  )
}
}
