import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  errorMsg: string = "";
  photo: any ;
  // form ID
  signupForm!: FormGroup;
  // pour creer instance
  constructor(private formBuilder: FormBuilder,
    private signupService: UserService,
    private router: Router
  ) { }

  ngOnInit() {
    console.log("here into signup");
    // Declaration des attribut 
    this.signupForm = this.formBuilder.group({
      FirstName: ["", [Validators.required, Validators.minLength(3)]],
      LastName: ["", [Validators.required, Validators.minLength(5)]],
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(4), Validators.maxLength(8)]],
      confirmPassword: ["", [Validators.required,]],
      phone: ["", [Validators.required, Validators.pattern('^[0-9]{8}$')]],
    })
  }

  // methode
  signup() {
    console.log("here is user", this.signupForm.value);
    let path = this.router.url;
    console.log("here is path", path);
    if (path == "/signup") {
      this.signupForm.value.role = "client"
    } else {
      this.signupForm.value.role = "admin"
    }
    this.signupService.signup(this.signupForm.value, this.photo).subscribe(
      (data) => {
        console.log("here is data", data);
        if (data.isAdded) {
          this.router.navigate(['signin'])
        } else {
          this.errorMsg = "Email Already Exists";
        }

      }
    )

  }
onImageSelected(event: Event){
 const inputElement = event.target as HTMLInputElement; 
    if (inputElement && inputElement.files && inputElement.files.length > 0) { 
      this.photo= inputElement.files[0]; 
      
    } 
}
}
