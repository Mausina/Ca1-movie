import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MovieapiService } from '../movieapi';

@Component({
  selector: 'app-results',
  imports: [RouterLink],
  templateUrl: './results.html',
  styleUrl: './results.css'
})
export class ResultsComponent {
  movieService = inject(MovieapiService);

  onNext(): void {
    this.movieService.nextPage(this.movieService.lastSearch());
  }

  onPrev(): void {
    this.movieService.previousPage(this.movieService.lastSearch());
  }
}