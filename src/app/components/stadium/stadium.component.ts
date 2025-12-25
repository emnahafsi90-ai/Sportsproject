import { Component } from '@angular/core';
import { AddStadiumComponent } from "../add-stadium/add-stadium.component";
import { NgFor } from '@angular/common';
import { StadiumService } from '../../services/stadium.service';

@Component({
  selector: 'app-stadium',
  imports: [AddStadiumComponent, NgFor],
  templateUrl: './stadium.component.html',
  styleUrl: './stadium.component.css'
})
export class StadiumComponent {
stadiumTab: any = [];
constructor (private stadiumService: StadiumService){}
ngOnInit(){
  this.stadiumService.getAllStadium().subscribe(
    (data) => {
      console.log("here is data", data);
      this.stadiumTab = data.tab;
    }
  )
}
}
