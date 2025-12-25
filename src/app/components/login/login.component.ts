import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { jwtDecode} from 'jwt-decode';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,NgIf],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
   errorMsg:string ="";
// Form Id
loginForm!: FormGroup;
// pour creer instance
constructor(private formBuilder : FormBuilder, 
  private userService:UserService,
  private router: Router){}

ngOnInit(){
  this.loginForm = this.formBuilder.group({
    email:["",[Validators.email]],
    password:["",[Validators.minLength(4),Validators.maxLength(8)]]
  })
}
login(){
  console.log("here is user from BE", this.loginForm.value);
  this.userService.login(this.loginForm.value).subscribe(
     (data) => {
      console.log("here is data", data);
      if (data.msg != "2") {
        this.errorMsg="email/password invalid"
      } else {
        // save token into LS
        localStorage.setItem("token",data.user)
        // decoded token
        let decodedToken: any = jwtDecode(data.user)
        console.log("here is decoded", decodedToken);
        if (decodedToken.fRole == "client") {
          this.router.navigate([""])
        } else {
          this.router.navigate(["admin"])
        }
      }
     }
  )
}
}
