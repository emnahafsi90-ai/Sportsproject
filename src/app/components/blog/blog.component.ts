import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { ArticleComponent } from '../article/article.component';

@Component({
  selector: 'app-blog',
  imports: [NgFor,ArticleComponent],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent {
   blogTab:any=[
    { id: 1, img: "images/img_1.jpg", description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Possimus deserunt saepe tempora dolorem", title: "Romolu to stay at Real Nadrid?", date:"May 20, 2020"},
    { id: 2, img: "images/img_2.jpg", description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Possimus deserunt saepe tempora dolorem", title: "Romolu to stay at Real Nadrid?", date:"May 20, 2020"},

   ]
  }
