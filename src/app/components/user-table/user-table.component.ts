import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-table',
  imports: [NgFor],
  templateUrl: './user-table.component.html',
  styleUrl: './user-table.component.css'
})
export class UserTableComponent {
userTab:any =[];
constructor(private router:Router,
  private userService:UserService
){}
ngOnInit(){
  this.userService.getAllUser().subscribe(
    (data) =>{
      console.log("here is data");
      this.userTab = data.tab;
    }
  )
}
goToInof(id: any){

this.router.navigate(["profile/" + id]);
}
}
