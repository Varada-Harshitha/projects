import React, { useState, useEffect } from 'react';
import { Container, Alert } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import api, { Movie, TVShow } from '../services/api';
import ContentCard from '../components/ContentCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Row, Col } from 'react-bootstrap';

const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState<(Movie | TVShow)[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query) {
      const searchContent = async () => {
        setLoading(true);
        try {
          const searchResults = await api.searchMulti(query);
          setResults(searchResults);
        } catch (error) {
          console.error('Error searching:', error);
          setResults([]);
        } finally {
          setLoading(false);
        }
      };

      searchContent();
    }
  }, [query]);

  const getContentType = (item: any): 'movie' | 'tv' => {
    return item.title ? 'movie' : 'tv';
  };

  return (
    <Container className="py-4">
      <div className="d-flex align-items-center mb-4">
        <SearchIcon className="me-3 text-primary" size={32} />
        <h1 className="section-title mb-0">Search Results</h1>
      </div>

      {query && (
        <Alert variant="info" className="mb-4">
          Showing results for: <strong>"{query}"</strong>
        </Alert>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : results.length > 0 ? (
        <Row className="g-4">
          {results.map((item: any) => (
            <Col key={item.id} xs={12} sm={6} md={4} lg={3}>
              <ContentCard content={item} type={getContentType(item)} />
            </Col>
          ))}
        </Row>
      ) : query ? (
        <Alert variant="warning">
          No results found for "{query}". Try searching with different keywords.
        </Alert>
      ) : (
        <Alert variant="info">
          Enter a search query to find movies and TV shows.
        </Alert>
      )}
    </Container>
  );
};

export default Search;