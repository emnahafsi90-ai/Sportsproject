import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatchService } from '../../services/match.service';
import { BannerComponent } from "../banner/banner.component";

@Component({
  selector: 'app-add-matches',
  imports: [FormsModule, BannerComponent],
  templateUrl: './add-matches.component.html',
  styleUrl: './add-matches.component.css'
})
export class AddMatchesComponent {
  obj: any = {}
  constructor(private matchServide: MatchService) { }
  addmatch() {
    console.log("here is obj", this.obj);
    this.matchServide.addMatch(this.obj).subscribe(
      (reponse) => {
        console.log("here is reponse from BE after ading match", reponse);

      }
    );

  }
}
