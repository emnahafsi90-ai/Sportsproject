import { Component } from '@angular/core';
import { TeamServiceService } from '../../services/team-service.service';
import { ActivatedRoute } from '@angular/router';
import { BlogComponent } from '../blog/blog.component';

@Component({
  selector: 'app-team-info',
  imports: [BlogComponent],
  templateUrl: './team-info.component.html',
  styleUrl: './team-info.component.css'
})
export class TeamInfoComponent {
constructor(private activetedRoute: ActivatedRoute,
  private teamsService:TeamServiceService
) { }
   ngOnInit() {
    // get ID from PATH
        let id = this.activetedRoute.snapshot.params['id'];
    this.teamsService.getTeamById(id).subscribe();
  }
}

