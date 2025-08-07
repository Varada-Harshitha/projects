import React from 'react';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { Star, Calendar } from 'lucide-react';
import { Movie, TVShow, getImageUrl } from '../services/api';

interface ContentCardProps {
  content: Movie | TVShow;
  type: 'movie' | 'tv';
}

const ContentCard: React.FC<ContentCardProps> = ({ content, type }) => {
  const isMovie = type === 'movie';
  const title = isMovie ? (content as Movie).title : (content as TVShow).name;
  const releaseDate = isMovie ? (content as Movie).release_date : (content as TVShow).first_air_date;
  const linkPath = `/${type}/${content.id}`;

  const formatDate = (dateString: string) => {
    if (!dateString) return 'TBA';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    });
  };

  const truncateOverview = (text: string, maxLength: number = 120) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + '...';
  };

  return (
    <Card className="content-card h-100" as={Link} to={linkPath} style={{ textDecoration: 'none' }}>
      <Card.Img 
        variant="top" 
        src={getImageUrl(content.poster_path)} 
        alt={title}
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg';
        }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="card-title">{title}</Card.Title>
        <Card.Text className="card-text flex-grow-1">
          {truncateOverview(content.overview)}
        </Card.Text>
        
        <div className="mt-auto">
          <div className="rating">
            <Star className="rating-star" size={16} fill="currentColor" />
            <span className="rating-text">{content.vote_average.toFixed(1)}</span>
          </div>
          
          <div className="release-date d-flex align-items-center mt-2">
            <Calendar size={14} className="me-1" />
            {formatDate(releaseDate)}
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ContentCard;