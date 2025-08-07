// Mock data for demonstration purposes
const mockMovies = [
  {
    id: 1,
    title: "The Dark Knight",
    overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets.",
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop_path: "/hqkIcbrOHL86UncnHIsHVcVmzue.jpg",
    release_date: "2008-07-18",
    vote_average: 8.5,
    genre_ids: [28, 80, 18],
    runtime: 152,
    tagline: "Why So Serious?"
  },
  {
    id: 2,
    title: "Inception",
    overview: "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible.",
    poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    backdrop_path: "/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
    release_date: "2010-07-16",
    vote_average: 8.8,
    genre_ids: [28, 878, 53],
    runtime: 148,
    tagline: "Your mind is the scene of the crime"
  },
  {
    id: 3,
    title: "Interstellar",
    overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
    poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop_path: "/pbrkL804c8yAv3zBZR4QPWZAAn0.jpg",
    release_date: "2014-11-07",
    vote_average: 8.6,
    genre_ids: [18, 878],
    runtime: 169,
    tagline: "Mankind was born on Earth. It was never meant to die here."
  },
  {
    id: 4,
    title: "Avengers: Endgame",
    overview: "After the devastating events of Avengers: Infinity War, the universe is in ruins due to the efforts of the Mad Titan, Thanos. With the help of remaining allies, the Avengers must assemble once more.",
    poster_path: "/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    backdrop_path: "/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
    release_date: "2019-04-26",
    vote_average: 8.4,
    genre_ids: [12, 878, 28],
    runtime: 181,
    tagline: "Avenge the fallen."
  },
  {
    id: 5,
    title: "Parasite",
    overview: "All unemployed, Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.",
    poster_path: "/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    backdrop_path: "/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg",
    release_date: "2019-05-30",
    vote_average: 8.5,
    genre_ids: [35, 53, 18],
    runtime: 132,
    tagline: "Act like you own the place."
  }
];

const mockTVShows = [
  {
    id: 1,
    name: "Breaking Bad",
    overview: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future.",
    poster_path: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
    backdrop_path: "/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg",
    first_air_date: "2008-01-20",
    vote_average: 9.5,
    genre_ids: [18, 80],
    number_of_seasons: 5,
    number_of_episodes: 62,
    tagline: "Change the equation."
  },
  {
    id: 2,
    name: "Game of Thrones",
    overview: "Seven noble families fight for control of the mythical land of Westeros. Friction between the houses leads to full-scale war. All while a very ancient evil awakens in the farthest north.",
    poster_path: "/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg",
    backdrop_path: "/suopoADq0k8YZr4dQXcU6pToj6s.jpg",
    first_air_date: "2011-04-17",
    vote_average: 9.3,
    genre_ids: [18, 10765, 10759],
    number_of_seasons: 8,
    number_of_episodes: 73,
    tagline: "Winter is coming."
  },
  {
    id: 3,
    name: "Stranger Things",
    overview: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    poster_path: "/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
    backdrop_path: "/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
    first_air_date: "2016-07-15",
    vote_average: 8.7,
    genre_ids: [18, 10765, 9648],
    number_of_seasons: 4,
    number_of_episodes: 42,
    tagline: "Friends don't lie."
  }
];

const mockGenres = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 14, name: "Fantasy" },
  { id: 36, name: "History" },
  { id: 27, name: "Horror" },
  { id: 10402, name: "Music" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Science Fiction" },
  { id: 10770, name: "TV Movie" },
  { id: 53, name: "Thriller" },
  { id: 10752, name: "War" },
  { id: 37, name: "Western" }
];

const API_KEY = 'your_api_key_here';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/w1280';

export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
  genres?: Genre[];
  runtime?: number;
  tagline?: string;
  videos?: VideoResponse;
  credits?: CreditsResponse;
}

export interface TVShow {
  id: number;
  name: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  first_air_date: string;
  vote_average: number;
  genre_ids: number[];
  genres?: Genre[];
  number_of_seasons?: number;
  number_of_episodes?: number;
  tagline?: string;
  videos?: VideoResponse;
  credits?: CreditsResponse;
}

export interface Genre {
  id: number;
  name: string;
}

export interface VideoResponse {
  results: Video[];
}

export interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
}

export interface CreditsResponse {
  cast: CastMember[];
  crew: CrewMember[];
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string;
}

export interface CrewMember {
  id: number;
  name: string;
  job: string;
  profile_path: string;
}

// Helper function to simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const api = {
  // Movies
  getTrendingMovies: async (): Promise<Movie[]> => {
    console.log('Fetching trending movies...');
    await delay(500); // Simulate network delay
    console.log('Trending movies data:', mockMovies);
    return mockMovies;
  },

  getUpcomingMovies: async (): Promise<Movie[]> => {
    await delay(500);
    return mockMovies.slice(0, 3);
  },

  getTopRatedMovies: async (): Promise<Movie[]> => {
    await delay(500);
    return mockMovies.slice(1, 4);
  },

  getPopularMovies: async (): Promise<Movie[]> => {
    await delay(500);
    return mockMovies;
  },

  getMovieDetails: async (id: string): Promise<Movie> => {
    await delay(500);
    const movie = mockMovies.find(m => m.id === parseInt(id));
    if (!movie) {
      throw new Error('Movie not found');
    }
    return {
      ...movie,
      videos: { results: [] },
      credits: { cast: [], crew: [] }
    };
  },

  // TV Shows
  getTrendingTVShows: async (): Promise<TVShow[]> => {
    await delay(500);
    return mockTVShows;
  },

  getTopRatedTVShows: async (): Promise<TVShow[]> => {
    await delay(500);
    return mockTVShows.slice(0, 2);
  },

  getPopularTVShows: async (): Promise<TVShow[]> => {
    await delay(500);
    return mockTVShows;
  },

  getTVShowDetails: async (id: string): Promise<TVShow> => {
    await delay(500);
    const show = mockTVShows.find(s => s.id === parseInt(id));
    if (!show) {
      throw new Error('TV show not found');
    }
    return {
      ...show,
      videos: { results: [] },
      credits: { cast: [], crew: [] }
    };
  },

  // Search
  searchMulti: async (query: string): Promise<(Movie | TVShow)[]> => {
    await delay(500);
    const results: (Movie | TVShow)[] = [];
    
    // Search movies
    const movieResults = mockMovies.filter(movie => 
      movie.title.toLowerCase().includes(query.toLowerCase()) ||
      movie.overview.toLowerCase().includes(query.toLowerCase())
    );
    
    // Search TV shows
    const tvResults = mockTVShows.filter(show => 
      show.name.toLowerCase().includes(query.toLowerCase()) ||
      show.overview.toLowerCase().includes(query.toLowerCase())
    );
    
    return [...movieResults, ...tvResults];
  },

  // Genres
  getMovieGenres: async (): Promise<Genre[]> => {
    await delay(300);
    return mockGenres;
  },

  getTVGenres: async (): Promise<Genre[]> => {
    await delay(300);
    return mockGenres;
  },

  // Discover with filters
  discoverMovies: async (genreId?: number): Promise<Movie[]> => {
    await delay(500);
    if (genreId) {
      return mockMovies.filter(movie => movie.genre_ids.includes(genreId));
    }
    return mockMovies;
  },

  discoverTVShows: async (genreId?: number): Promise<TVShow[]> => {
    await delay(500);
    if (genreId) {
      return mockTVShows.filter(show => show.genre_ids.includes(genreId));
    }
    return mockTVShows;
  }
};

export const getImageUrl = (path: string): string => {
  return path ? `${IMAGE_BASE_URL}${path}` : 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg';
};

export const getBackdropUrl = (path: string): string => {
  return path ? `${BACKDROP_BASE_URL}${path}` : 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg';
};

export default api;