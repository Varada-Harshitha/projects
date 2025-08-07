import React from 'react';
import { Row, Col } from 'react-bootstrap';
import ContentCard from './ContentCard';
import { Movie, TVShow } from '../services/api';

interface ContentGridProps {
  content: (Movie | TVShow)[];
  type: 'movie' | 'tv';
}

const ContentGrid: React.FC<ContentGridProps> = ({ content, type }) => {
  return (
    <Row className="g-4">
      {content.map((item) => (
        <Col key={item.id} xs={12} sm={6} md={4} lg={3}>
          <ContentCard content={item} type={type} />
        </Col>
      ))}
    </Row>
  );
};

export default ContentGrid;