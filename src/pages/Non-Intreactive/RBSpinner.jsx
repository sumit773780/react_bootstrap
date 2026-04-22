import React, { useState } from 'react';
import { Spinner, Button } from 'react-bootstrap';

function RBSpinners() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 3000);
  };

  return (
    <div>
      <Button className='me-3'
        variant="primary"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? <Spinner animation="border" size="sm" /> : 'Click to Submit'}
      </Button>
      <Button
        variant="danger"
        onClick={() => setLoading(false)}
        disabled={!loading}
      >
        Cancel
      </Button>
    </div>
  );
}

export default RBSpinners;