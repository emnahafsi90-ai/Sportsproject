import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { getfromls } from '../../shared/generated';
import { ResultComponent } from '../result/result.component';
import { MatchService } from '../../services/match.service';

@Component({
  selector: 'app-match-info7',
  imports: [ResultComponent],
  templateUrl: './match-info7.component.html',
  styleUrl: './match-info7.component.css'
})
export class MatchInfo7Component {

  foundMatch: any = {};

  constructor(
    private activedRouter: ActivatedRoute, 
    private matchService:MatchService) { }

  ngOnInit() {
    // get id from path 
    let id = this.activedRouter.snapshot.params['id'];
    this.matchService.getMatchById(id).subscribe(
      (data) =>{
        console.log("here is data", data);
        this.foundMatch = data.obj;
      }
    );
    
  }


}
