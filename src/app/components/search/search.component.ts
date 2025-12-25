import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { ResultComponent } from '../result/result.component';
import { MatchService } from '../../services/match.service';

@Component({
  selector: 'app-search',
  imports: [FormsModule, NgIf, NgFor,ResultComponent],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  
  obj:any ={}
  results: any= [];
  
  constructor(private matchService: MatchService){}

Search(){
  this.matchService.SearchByName(this.obj).subscribe(
      (data) =>{
        console.log("here is data", data);
        this.results = data.tab;
      }
    )
}
}
