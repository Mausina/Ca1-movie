import { Component } from '@angular/core';
import { SearchComponent } from '../search/search';
import { ResultsComponent } from '../results/results';

@Component({
  selector: 'app-home',
  imports: [SearchComponent, ResultsComponent],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {}