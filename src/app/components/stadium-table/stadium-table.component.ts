import { NgClass, NgFor, NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StadiumService } from '../../services/stadium.service';

@Component({
  selector: 'app-stadium-table',
  imports: [NgFor],
  templateUrl: './stadium-table.component.html',
  styleUrl: './stadium-table.component.css'
})
export class StadiumTableComponent {
  stadiumTab: any = [];
  constructor(
    private router: Router,
    private stadiumService: StadiumService
  ){}

  ngOnInit(){
    this.stadiumService.getAllStadium().subscribe(
      (data) =>{
        console.log("here is data", data);
        this.stadiumTab = data.tab;      
      }
    )
  }
  
deleteStadium(id: any){
this.stadiumService.deleteStadium(id).subscribe(
  (data) =>{
    console.log("here is data" ,data);
    if ((data.isDeleted)) {
      this.stadiumService.getAllStadium().subscribe(
        (data) =>{
          this.stadiumTab = data.tab;
        }
      )
    }
    
  }
)
}
gotoEditStadium(id: any){
  this.router.navigate(['editstadium/' + id]);
}
gotoInfo(){}
 
}
