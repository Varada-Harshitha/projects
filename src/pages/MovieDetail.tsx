import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { Star, Calendar, Clock, Play } from 'lucide-react';
import api, { Movie, getBackdropUrl, getImageUrl } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const MovieDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      if (id) {
        try {
          const movieData = await api.getMovieDetails(id);
          setMovie(movieData);
        } catch (error) {
          console.error('Error fetching movie:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!movie) {
    return (
      <Container className="py-4">
        <div className="text-center">
          <h2>Movie not found</h2>
        </div>
      </Container>
    );
  }

  const formatRuntime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };

  const trailer = movie.videos?.results.find(
    video => video.type === 'Trailer' && video.site === 'YouTube'
  );

  return (
    <>
      {/* Hero Section with Backdrop */}
      <div 
        className="detail-hero"
        style={{ 
          backgroundImage: `url(${getBackdropUrl(movie.backdrop_path)})` 
        }}
      >
        <Container>
          <Row className="detail-content">
            <Col md={4}>
              <img 
                src={getImageUrl(movie.poster_path)} 
                alt={movie.title}
                className="img-fluid rounded shadow-lg"
                style={{ maxHeight: '600px' }}
              />
            </Col>
            <Col md={8}>
              <h1 className="detail-title">{movie.title}</h1>
              {movie.tagline && (
                <p className="text-muted fst-italic fs-5 mb-3">"{movie.tagline}"</p>
              )}
              
              <div className="detail-meta">
                <div className="meta-item">
                  <Star className="rating-star" size={20} fill="currentColor" />
                  <span className="fs-5 fw-bold">{movie.vote_average.toFixed(1)}/10</span>
                </div>
                
                <div className="meta-item">
                  <Calendar size={20} />
                  <span>{new Date(movie.release_date).getFullYear()}</span>
                </div>
                
                {movie.runtime && (
                  <div className="meta-item">
                    <Clock size={20} />
                    <span>{formatRuntime(movie.runtime)}</span>
                  </div>
                )}
              </div>

              {movie.genres && (
                <div className="mb-3">
                  {movie.genres.map(genre => (
                    <Badge key={genre.id} bg="secondary" className="me-2">
                      {genre.name}
                    </Badge>
                  ))}
                </div>
              )}

              <p className="overview fs-6">{movie.overview}</p>

              {trailer && (
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg"
                >
                  <Play size={20} className="me-2" />
                  Watch Trailer
                </a>
              )}
            </Col>
          </Row>
        </Container>
      </div>

      {/* Cast Section */}
      {movie.credits && movie.credits.cast.length > 0 && (
        <Container className="py-4">
          <h3 className="mb-4">Cast</h3>
          <Row className="g-3">
            {movie.credits.cast.slice(0, 8).map(actor => (
              <Col key={actor.id} xs={6} sm={4} md={3} lg={2}>
                <div className="text-center">
                  <img
                    src={actor.profile_path 
                      ? getImageUrl(actor.profile_path) 
                      : 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg'
                    }
                    alt={actor.name}
                    className="img-fluid rounded-circle mb-2"
                    style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                  />
                  <h6 className="mb-1">{actor.name}</h6>
                  <small className="text-muted">{actor.character}</small>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      )}
    </>
  );
};

export default MovieDetail;