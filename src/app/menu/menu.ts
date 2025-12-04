import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';

interface Movie {
  id: number;
  title: string;
  year: number;
  runtime: string;
  rating: number;
  genre: string[];
  description: string;
  poster: string;
  cast: string;
  director: string;
  boxOffice: string;
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css']
})
export class MenuComponent implements OnInit {
  currentUser: string | null = '';
  searchTerm: string = '';
  currentFilter: string = 'all';
  filteredMovies: Movie[] = [];
  movies: Movie[] = [];
  selectedMovie: Movie | null = null;
  showDetail: boolean = false;

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    this.loadMovies();
    this.filteredMovies = [...this.movies];
  }

  loadMovies() {
    this.movies = [
      {
        id: 1,
        title: 'The Dark Knight',
        year: 2008,
        runtime: '152 min',
        rating: 9.0,
        genre: ['Action', 'Crime', 'Drama'],
        description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
        poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg',
        cast: 'Christian Bale, Heath Ledger, Aaron Eckhart',
        director: 'Christopher Nolan',
        boxOffice: '$1.005 billion'
      },
      {
        id: 2,
        title: 'Inception',
        year: 2010,
        runtime: '148 min',
        rating: 8.8,
        genre: ['Action', 'Sci-Fi', 'Thriller'],
        description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
        poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg',
        cast: 'Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page',
        director: 'Christopher Nolan',
        boxOffice: '$836.8 million'
      },
      {
        id: 3,
        title: 'The Shawshank Redemption',
        year: 1994,
        runtime: '142 min',
        rating: 9.3,
        genre: ['Drama'],
        description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
        poster: 'https://m.media-amazon.com/images/M/MV5BMDFkYTc0MGEtZmNhMC00ZDIzLWFmNTEtODM1ZmRlYWMwMWFmXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg',
        cast: 'Tim Robbins, Morgan Freeman, Bob Gunton',
        director: 'Frank Darabont',
        boxOffice: '$28.3 million'
      },
      {
        id: 4,
        title: 'Pulp Fiction',
        year: 1994,
        runtime: '154 min',
        rating: 8.9,
        genre: ['Crime', 'Drama'],
        description: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
        poster: 'https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg',
        cast: 'John Travolta, Uma Thurman, Samuel L. Jackson',
        director: 'Quentin Tarantino',
        boxOffice: '$214.2 million'
      },
      {
        id: 5,
        title: 'The Matrix',
        year: 1999,
        runtime: '136 min',
        rating: 8.7,
        genre: ['Action', 'Sci-Fi'],
        description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
        poster: 'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg',
        cast: 'Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss',
        director: 'Lana Wachowski, Lilly Wachowski',
        boxOffice: '$467.2 million'
      },
      {
        id: 6,
        title: 'Forrest Gump',
        year: 1994,
        runtime: '142 min',
        rating: 8.8,
        genre: ['Drama', 'Romance'],
        description: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.',
        poster: 'https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg',
        cast: 'Tom Hanks, Robin Wright, Gary Sinise',
        director: 'Robert Zemeckis',
        boxOffice: '$677.4 million'
      }
    ];
  }

  onSearch() {
    this.applyFilters();
  }

  clearSearch() {
    this.searchTerm = '';
    this.applyFilters();
  }

  onFilter(filter: string) {
    this.currentFilter = filter;
    this.applyFilters();
  }

  private applyFilters() {
    let filtered = [...this.movies];

    // Apply search filter
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(movie =>
        movie.title.toLowerCase().includes(term) ||
        movie.description.toLowerCase().includes(term) ||
        movie.genre.some(g => g.toLowerCase().includes(term))
      );
    }

    // Apply category filter
    if (this.currentFilter !== 'all') {
      filtered = filtered.filter(movie =>
        movie.genre.some(g => g.toLowerCase() === this.currentFilter.toLowerCase())
      );
    }

    this.filteredMovies = filtered;
  }

  showMovieDetails(movie: Movie) {
    this.selectedMovie = movie;
    this.showDetail = true;
  }

  closeMovieDetails() {
    this.showDetail = false;
    this.selectedMovie = null;
  }

  logout() {
    this.authService.logout();
  }
}
