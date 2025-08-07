import React from 'react';
import { Button, ButtonGroup } from 'react-bootstrap';
import { Genre } from '../services/api';

interface GenreFilterProps {
  genres: Genre[];
  selectedGenre: number | null;
  onGenreSelect: (genreId: number | null) => void;
}

const GenreFilter: React.FC<GenreFilterProps> = ({ genres, selectedGenre, onGenreSelect }) => {
  return (
    <div className="genre-filters">
      <div className="d-flex flex-wrap justify-content-center">
        <Button
          variant="outline-light"
          className={`filter-btn ${selectedGenre === null ? 'active' : ''}`}
          onClick={() => onGenreSelect(null)}
        >
          All
        </Button>
        {genres.map((genre) => (
          <Button
            key={genre.id}
            variant="outline-light"
            className={`filter-btn ${selectedGenre === genre.id ? 'active' : ''}`}
            onClick={() => onGenreSelect(genre.id)}
          >
            {genre.name}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default GenreFilter;