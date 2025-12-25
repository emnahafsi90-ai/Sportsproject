import { NgClass, NgFor, NgIf, NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatchService } from '../../services/match.service';

@Component({
  selector: 'app-matches-table',
  imports: [NgFor,NgStyle,NgClass,NgIf],
  templateUrl: './matches-table.component.html',
  styleUrl: './matches-table.component.css'
})

export class MatchesTableComponent {
  matchesTab: any = [];
constructor(
   private router: Router,
   private matchService: MatchService,
   ){}

  ngOnInit(){
    this.matchService.getAllMatch().subscribe(
      (data) => {
        console.log("here is data",data);
        this.matchesTab = data.tab;
      }
    );
  }


  deleteMatche(id : any){

    this.matchService.deleteMatch(id).subscribe(
      (reponse) =>{
        console.log("here is reponse after match delete",reponse);
        if (reponse.isDeleted) {
          this.matchService.getAllMatch().subscribe(
            (data) => {
              this.matchesTab = data.tab;
            }
          )
        }
      }
    );
    
  }


  gotoInfo(id:any){
    // location.reload(match.html)
  this.router.navigate(['matchinfo/'+ id]);
  }

  gotoEditMatche(id:any){
// location.reload()
    this.router.navigate(['editmatch/' + id]);
  }

  scorColor(a:number,b:number){
    if (a>b) {
      return 'green';
    } else if (a<b) {
      return 'red'
    } 
    return 'bleu';
  }
  
}
