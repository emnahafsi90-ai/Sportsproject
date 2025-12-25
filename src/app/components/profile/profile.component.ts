import { Component } from '@angular/core';
import { UserService } from '../../services/user.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
obj: any ={};
constructor(private userService: UserService,
  private activetedRouter: ActivatedRoute
){}

ngOnInit(){
  let id = this.activetedRouter.snapshot.params['id'];
  this.userService.getByIdUser(id).subscribe(
    (data) =>{
      console.log("here is data", data);
      this.obj = data.obj;
    }
  )
}
}
