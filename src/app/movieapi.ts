import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { take } from 'rxjs';
import { MovieDetails, SearchResults } from './models/moviedetails.interface';

@Injectable({
  providedIn: 'root'
})
export class MovieapiService {
  public movie = signal<MovieDetails | null>(null);
  public movies = signal<SearchResults | null>(null);
  public totalResults = signal<number>(0);
  public maxPages = signal<number>(0);
  public currentPage = signal<number>(1);
  public lastSearch = signal<string>('');

  private baseUrl = 'https://www.omdbapi.com/';
  private apiKey = 'b92d876a';

  private http = inject(HttpClient);

  getMovies(title: string, page: number = 1): void {
    this.lastSearch.set(title);
    const url = `${this.baseUrl}?s=${encodeURIComponent(title)}&page=${page}&apikey=${this.apiKey}`;
    this.http.get<SearchResults>(url).pipe(take(1)).subscribe(data => {
      this.movies.set(data);
      if (data.Response === 'True') {
        const total = parseInt(data.totalResults);
        this.totalResults.set(total);
        this.maxPages.set(Math.ceil(total / 10));
      }
    });
  }

  getMovie(id: string): void {
    const url = `${this.baseUrl}?i=${id}&plot=full&apikey=${this.apiKey}`;
    this.http.get<MovieDetails>(url).pipe(take(1)).subscribe(data => {
      this.movie.set(data);
    });
  }

  nextPage(title: string): void {
    const next = this.currentPage() + 1;
    if (next <= this.maxPages()) {
      this.currentPage.set(next);
      this.getMovies(title, next);
    }
  }

  previousPage(title: string): void {
    const prev = this.currentPage() - 1;
    if (prev >= 1) {
      this.currentPage.set(prev);
      this.getMovies(title, prev);
    }
  }
}