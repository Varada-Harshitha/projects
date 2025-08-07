import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { Star, Calendar, Tv, Play } from 'lucide-react';
import api, { TVShow, getBackdropUrl, getImageUrl } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const TVDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [tvShow, setTvShow] = useState<TVShow | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTVShow = async () => {
      if (id) {
        try {
          const tvData = await api.getTVShowDetails(id);
          setTvShow(tvData);
        } catch (error) {
          console.error('Error fetching TV show:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchTVShow();
  }, [id]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!tvShow) {
    return (
      <Container className="py-4">
        <div className="text-center">
          <h2>TV Show not found</h2>
        </div>
      </Container>
    );
  }

  const trailer = tvShow.videos?.results.find(
    video => video.type === 'Trailer' && video.site === 'YouTube'
  );

  return (
    <>
      {/* Hero Section with Backdrop */}
      <div 
        className="detail-hero"
        style={{ 
          backgroundImage: `url(${getBackdropUrl(tvShow.backdrop_path)})` 
        }}
      >
        <Container>
          <Row className="detail-content">
            <Col md={4}>
              <img 
                src={getImageUrl(tvShow.poster_path)} 
                alt={tvShow.name}
                className="img-fluid rounded shadow-lg"
                style={{ maxHeight: '600px' }}
              />
            </Col>
            <Col md={8}>
              <h1 className="detail-title">{tvShow.name}</h1>
              {tvShow.tagline && (
                <p className="text-muted fst-italic fs-5 mb-3">"{tvShow.tagline}"</p>
              )}
              
              <div className="detail-meta">
                <div className="meta-item">
                  <Star className="rating-star" size={20} fill="currentColor" />
                  <span className="fs-5 fw-bold">{tvShow.vote_average.toFixed(1)}/10</span>
                </div>
                
                <div className="meta-item">
                  <Calendar size={20} />
                  <span>{new Date(tvShow.first_air_date).getFullYear()}</span>
                </div>
                
                {tvShow.number_of_seasons && (
                  <div className="meta-item">
                    <Tv size={20} />
                    <span>
                      {tvShow.number_of_seasons} Season{tvShow.number_of_seasons > 1 ? 's' : ''} 
                      {tvShow.number_of_episodes && ` • ${tvShow.number_of_episodes} Episodes`}
                    </span>
                  </div>
                )}
              </div>

              {tvShow.genres && (
                <div className="mb-3">
                  {tvShow.genres.map(genre => (
                    <Badge key={genre.id} bg="secondary" className="me-2">
                      {genre.name}
                    </Badge>
                  ))}
                </div>
              )}

              <p className="overview fs-6">{tvShow.overview}</p>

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
      {tvShow.credits && tvShow.credits.cast.length > 0 && (
        <Container className="py-4">
          <h3 className="mb-4">Cast</h3>
          <Row className="g-3">
            {tvShow.credits.cast.slice(0, 8).map(actor => (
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

export default TVDetail;