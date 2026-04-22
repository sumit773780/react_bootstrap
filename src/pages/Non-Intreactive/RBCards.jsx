import { Card, Button, Row, Col, Container } from "react-bootstrap";
import Headphones1 from "./../../assets/image/headphone1.avif";
import Headphones2 from "./../../assets/image/headphone2.webp";
import Headphones3 from "./../../assets/image/headphone3.jpeg";


const products = [
    {
        id: 1,
        title: "Bluetooth Headphones",
        image: Headphones1,
        description:
            "40mm Bass Drivers, 60ms Low Latency, Fast Charging, Bluetooth 5.4",
        price: "₹1,399",
        oldPrice: "₹3,999",
    },
    {
        id: 2,
        title: "Gaming Headphone",
        image:Headphones2,
        description:
            "RGB Lights, Dual Pairing, 70H Playtime, Detachable Mic",
        price: "₹1,399",
        oldPrice: "₹3,999",
    },
    {
        id: 3,
        title: "boAt Rockerz 450",
        image: Headphones3,
        description:
            "15H Battery, Integrated Controls, Wireless Bluetooth",
        price: "₹1,399",
        oldPrice: "₹3,999",
    },
];

const RBCards = () => {
    return (
        <Container className="mt-4">
            <h4 className="mb-4">Product Cards</h4>

            <Row>
                {products.map((item) => (
                    <Col md={4} key={item.id} className="mb-4">
                        <Card className="h-100 shadow-sm">
                            <Card.Img
                                variant="top"
                                src={item.image}
                                style={{ height: "250px", objectFit: "contain" }}
                            />
                            <Card.Body>
                                <Card.Title>{item.title}</Card.Title>
                                <Card.Text>{item.description}</Card.Text>

                                <h6>
                                    {item.price}{" "}
                                    <span
                                        style={{
                                            textDecoration: "line-through",
                                            color: "gray",
                                            marginLeft: "10px",
                                        }}
                                    >
                                        {item.oldPrice}
                                    </span>
                                </h6>

                                <div className="d-flex justify-content-between mt-3">
                                    <Button variant="outline-primary">
                                        Add To Cart
                                    </Button>
                                    <Button variant="primary">Buy Now</Button>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default RBCards;