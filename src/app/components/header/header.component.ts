import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { jwtDecode} from 'jwt-decode';

@Component({
  selector: 'app-header',
  imports: [RouterLink, NgIf],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  constructor(private router: Router){}
 user :any ={};

logIn(): boolean{
  let jwt = localStorage.getItem("token");
  if (jwt) {
    this.user = jwtDecode(jwt);
    console.log(this.user);
    
  } 
  return !!jwt;
}
logOut(){
  localStorage.removeItem("token")
 this.router.navigate([""]);
}
}
