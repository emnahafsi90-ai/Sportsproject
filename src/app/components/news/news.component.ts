import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { InfoComponent } from '../info/info.component';

@Component({
  selector: 'app-news',
  imports: [NgFor,InfoComponent],
  templateUrl: './news.component.html',
  styleUrl: './news.component.css'
})
export class NewsComponent {
  newsTab:any=[
    { id: 1, img: "images/img_1.jpg", description: "Kai Nets Double To Secure Comfortable Away Win", avatar: "images/person_1.jpg" , name: "Mellissa Allison",date:"19/11/2025"},
    { id: 2, img: "images/img_3.jpg", description: "Kai Nets Double To Secure Comfortable Away Win", avatar: "images/person_1.jpg" , name: "Mellissa Allison",date:"25/11/2025"},
    { id: 3, img: "images/img_2.jpg", description: "Kai Nets Double To Secure Comfortable Away Win", avatar: "images/person_1.jpg" , name: "Mellissa Allison",date:"11/11/2025"},
  ]
}
