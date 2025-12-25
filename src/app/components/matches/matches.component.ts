import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { ResultComponent } from '../result/result.component';
import { MatchService } from '../../services/match.service';
import { BannerComponent } from "../banner/banner.component";

@Component({
  selector: 'app-matches',
  imports: [NgFor, ResultComponent, BannerComponent],
  templateUrl: './matches.component.html',
  styleUrl: './matches.component.css'
})
export class MatchesComponent {
  matchTab: any= [];
  constructor (private matchServices: MatchService){}
  ngOnInit(){
    this.matchServices.getAllMatch().subscribe(
      (reponse) =>{
        console.log("here is reponse from BE", reponse);
        this.matchTab = reponse.tab;   
      }
    )
  }
  updateToMatch(T: any){
  this.matchTab = T;
  }
}
