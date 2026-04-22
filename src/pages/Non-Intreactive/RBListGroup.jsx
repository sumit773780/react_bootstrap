import React from "react";
import { ListGroup, Card } from "react-bootstrap";
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter, FaLinkedin } from "react-icons/fa";

const RBListGroup = () => {
  return (
    <Card style={{ width: "22rem" }}>
      <Card.Body>
        <Card.Title>Social Media Traffic</Card.Title>

        <ListGroup variant="flush">
          <ListGroup.Item className="d-flex justify-content-between align-items-center">
            <span><FaFacebook color="#1877F2" /> Facebook</span>
            <span>20%</span>
          </ListGroup.Item>

          <ListGroup.Item className="d-flex justify-content-between align-items-center">
            <span><FaInstagram color="#1877F2" /> Instagram</span>
            <span>20%</span>
          </ListGroup.Item>

          <ListGroup.Item className="d-flex justify-content-between align-items-center">
            <span><FaYoutube color="#1877F2" /> YouTube</span>
            <span>20%</span>
          </ListGroup.Item>

          <ListGroup.Item className="d-flex justify-content-between align-items-center">
            <span><FaTwitter color="#1877F2" /> Twitter/X</span>
            <span>20%</span>
          </ListGroup.Item>

          <ListGroup.Item className="d-flex justify-content-between align-items-center">
            <span><FaLinkedin color="#1877F2" /> LinkedIn</span>
            <span>20%</span>
          </ListGroup.Item>
        </ListGroup>

      </Card.Body>
    </Card>
  );
};

export default RBListGroup;