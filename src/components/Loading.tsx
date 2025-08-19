import React from 'react';
import { Spinner } from 'react-bootstrap';

const Loading: React.FC = () => (
  <div role="status" aria-label="Loading">
    <Spinner animation="border" role="status">
      <span className="sr-only">Loading...</span>
    </Spinner>
  </div>
);

export default Loading;