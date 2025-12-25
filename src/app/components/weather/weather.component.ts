import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { WeatherService } from '../../services/weather.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-weather',
  imports: [ReactiveFormsModule,NgIf],
  templateUrl: './weather.component.html',
  styleUrl: './weather.component.css'
})
export class WeatherComponent {
weatherForm! : FormGroup;

obj: any ={};

constructor(private formBuilder: FormBuilder,
  private weather: WeatherService
){}

ngOnInit(){
  this.weatherForm = this.formBuilder.group({
    city: ["",[Validators.required]]
  })
}

search(){
  console.log("here is search", this.weatherForm.value);
  this.weather.weather(this.weatherForm.value).subscribe(
    (data)=>{
      console.log("here is data" ,data.obj);
      this.obj = data.obj;
    }
  )
}
}
