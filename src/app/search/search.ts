import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MovieapiService } from '../movieapi';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css'
})
export class SearchComponent {
  movieService = inject(MovieapiService);
  searchTitle = signal('');

  onSearch(): void {
    if (this.searchTitle().trim()) {
      this.movieService.currentPage.set(1);
      this.movieService.getMovies(this.searchTitle().trim());
    }
  }
}