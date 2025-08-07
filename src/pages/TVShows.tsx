import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { Tv } from 'lucide-react';
import api, { TVShow, Genre } from '../services/api';
import ContentGrid from '../components/ContentGrid';
import GenreFilter from '../components/GenreFilter';
import LoadingSpinner from '../components/LoadingSpinner';

const TVShows: React.FC = () => {
  const [tvShows, setTvShows] = useState<TVShow[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const genreData = await api.getTVGenres();
        setGenres(genreData);
      } catch (error) {
        console.error('Error fetching genres:', error);
      }
    };

    fetchGenres();
  }, []);

  useEffect(() => {
    const fetchTVShows = async () => {
      setLoading(true);
      try {
        const tvData = await api.discoverTVShows(selectedGenre || undefined);
        setTvShows(tvData);
      } catch (error) {
        console.error('Error fetching TV shows:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTVShows();
  }, [selectedGenre]);

  return (
    <Container className="py-4">
      <div className="d-flex align-items-center mb-4">
        <Tv className="me-3 text-primary" size={32} />
        <h1 className="section-title mb-0">TV Shows</h1>
      </div>

      <GenreFilter
        genres={genres}
        selectedGenre={selectedGenre}
        onGenreSelect={setSelectedGenre}
      />

      {loading ? (
        <LoadingSpinner />
      ) : (
        <ContentGrid content={tvShows} type="tv" />
      )}
    </Container>
  );
};

export default TVShows;