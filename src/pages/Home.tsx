import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { TrendingUp as Trending, Film, Tv, Award } from 'lucide-react';
import api, { Movie, TVShow } from '../services/api';
import ContentGrid from '../components/ContentGrid';
import LoadingSpinner from '../components/LoadingSpinner';

const Home: React.FC = () => {
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [trendingTVShows, setTrendingTVShows] = useState<TVShow[]>([]);
  const [upcomingMovies, setUpcomingMovies] = useState<Movie[]>([]);
  const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trending, tvTrending, upcoming, topRated] = await Promise.all([
          api.getTrendingMovies(),
          api.getTrendingTVShows(),
          api.getUpcomingMovies(),
          api.getTopRatedMovies()
        ]);

        setTrendingMovies(trending.slice(0, 8));
        setTrendingTVShows(tvTrending.slice(0, 8));
        setUpcomingMovies(upcoming.slice(0, 8));
        setTopRatedMovies(topRated.slice(0, 8));
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <Row className="text-center">
            <Col>
              <h1 className="hero-title">Discover Amazing Content</h1>
              <p className="hero-subtitle">
                Explore the latest trending movies and TV shows from around the world
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <Container>
        {/* Trending Movies */}
        <section className="content-section">
          <div className="d-flex align-items-center mb-4">
            <Trending className="me-3 text-primary" size={32} />
            <h2 className="section-title mb-0">Trending Movies</h2>
          </div>
          <ContentGrid content={trendingMovies} type="movie" />
        </section>

        {/* Trending TV Shows */}
        <section className="content-section">
          <div className="d-flex align-items-center mb-4">
            <Tv className="me-3 text-primary" size={32} />
            <h2 className="section-title mb-0">Trending TV Shows</h2>
          </div>
          <ContentGrid content={trendingTVShows} type="tv" />
        </section>

        {/* Upcoming Movies */}
        <section className="content-section">
          <div className="d-flex align-items-center mb-4">
            <Film className="me-3 text-primary" size={32} />
            <h2 className="section-title mb-0">Upcoming Movies</h2>
          </div>
          <ContentGrid content={upcomingMovies} type="movie" />
        </section>

        {/* Top Rated Movies */}
        <section className="content-section">
          <div className="d-flex align-items-center mb-4">
            <Award className="me-3 text-primary" size={32} />
            <h2 className="section-title mb-0">Top Rated Movies</h2>
          </div>
          <ContentGrid content={topRatedMovies} type="movie" />
        </section>
      </Container>
    </>
  );
};

export default Home;