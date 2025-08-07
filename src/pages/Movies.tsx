import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { Film } from 'lucide-react';
import api, { Movie, Genre } from '../services/api';
import ContentGrid from '../components/ContentGrid';
import GenreFilter from '../components/GenreFilter';
import LoadingSpinner from '../components/LoadingSpinner';

const Movies: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const genreData = await api.getMovieGenres();
        setGenres(genreData);
      } catch (error) {
        console.error('Error fetching genres:', error);
      }
    };

    fetchGenres();
  }, []);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const movieData = await api.discoverMovies(selectedGenre || undefined);
        setMovies(movieData);
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [selectedGenre]);

  return (
    <Container className="py-4">
      <div className="d-flex align-items-center mb-4">
        <Film className="me-3 text-primary" size={32} />
        <h1 className="section-title mb-0">Movies</h1>
      </div>

      <GenreFilter
        genres={genres}
        selectedGenre={selectedGenre}
        onGenreSelect={setSelectedGenre}
      />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <ContentGrid content={movies} type="movie" />
      )}
    </Container>
  );
};

export default Movies;