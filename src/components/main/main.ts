import { Component } from '@angular/core';
import { Blog } from '../blog/blog';

@Component({
  selector: 'app-main',
  imports: [Blog],
  templateUrl: './main.html',
  styleUrls: ['./main.css']
})
export class Main {
  
}
