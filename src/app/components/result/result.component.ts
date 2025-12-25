import { NgClass, NgStyle } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatchService } from '../../services/match.service';

@Component({
  selector: 'app-result',
  imports: [NgStyle,NgClass],
  templateUrl: './result.component.html',
  styleUrl: './result.component.css'
})
export class ResultComponent {
   @Input() obj:any={}
   @Output() matchToSend: EventEmitter<any> = new EventEmitter();
  constructor(private matchService: MatchService){}
   scorColor(a: number,b:number){
    if (a>b) {
      return 'green';
    } else if (a<b) {
      return 'red'
    } 
    return 'bleu';
   }

   deletematches(id: any){
     this.matchService.deleteMatch(id).subscribe(
      (data) =>{
        console.log("here is data after delete match", data);
        if (data.isDeleted) {
          this.matchService.getAllMatch().subscribe(
            (reponse) =>{
              console.log("here is data from BE",reponse.tab); 
              this.matchToSend.emit(reponse.tab);
            }
          )
        }
      }
     )
   }
}
