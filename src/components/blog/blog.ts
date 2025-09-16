import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-blog',
  imports: [],
  templateUrl: './blog.html',
  styleUrl: './blog.css'
})
export class Blog {
  @Input() title: string = '';
  @Input() content: string = '';
  @Input() author: string = '';
  @Input() date: string = '';           
}
