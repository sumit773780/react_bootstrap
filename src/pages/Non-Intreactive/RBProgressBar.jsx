import React, { useState } from "react";
import { Button, ProgressBar, Card, Badge } from "react-bootstrap";

const RBProgressBars = () => {
  const [progress, setProgress] = useState(5);

  const increaseProgress = () => {
    if (progress < 100) setProgress(progress + 5);
  };

  const decreaseProgress = () => {
    if (progress > 0) setProgress(progress - 5);
  };

  return (
    <div style={{ width: "28rem" }}>
      
      <div className="mb-3">
        <Button variant="primary" onClick={increaseProgress} className="me-2">
          Progress + 5%
        </Button>
        <Button variant="primary" onClick={decreaseProgress}>
          Progress - 5%
        </Button>
      </div>

      <h6>Completed {progress}%</h6>
      <ProgressBar now={progress} label={`${progress}%`} className="mb-4" />
      <ProgressBar variant="danger" now={progress} label={`${progress}%`} className="mb-4" />

      <Card>
        <Card.Body>
          <Card.Title>Bootstrap Dashboard Application</Card.Title>
          <Card.Subtitle className="mb-2 text-muted">
            Web Development
          </Card.Subtitle>

          <Card.Text>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </Card.Text>

          <Badge bg="info" className="mb-2">
            In Progress
          </Badge>

          <ProgressBar now={progress} className="mb-3" />

          <div className="d-flex justify-content-between">
            <div>
              <strong>Due Date:</strong> <br />
              30 Jan, 2026
            </div>
            <div>
              <strong>Budget:</strong> <br />
              123,000
            </div>
          </div>
        </Card.Body>
      </Card>

    </div>
  );
};

export default RBProgressBars;