import React, { useEffect, useState } from "react";
import { Card, Col, Container, Row, Spinner } from "react-bootstrap";

const FetchApi = () => {
  const [products, setProducts] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();
  useEffect(() => {
    setLoading(true);
    //mobiles "https://dummyjson.com/products/search?q=phone"
    // smartphones 'https://dummyjson.com/products/category/smartphones'
    fetch('https://dummyjson.com/products')
      .then((response) => response.json())
      .then((data) => setProducts(data.products))
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, []);
  return (
    <div>
      FETCH API
      <Container>
        <Row>
          {loading ? (
            <div>
              <Spinner />
            </div>
          ) : (
            <>
              {products?.map((product) => {
                return (
                  <Col md={3} className="m-2" key={product.id}>
                    <Card>
                      <Card.Img src={product.thumbnail} />
                      <Card.Body>
                        {product.title}
                        <hr />
                        <strong>Price: </strong>
                        {product.price}
                      </Card.Body>
                    </Card>
                  </Col>
                );
              })}
            </>
          )}
        </Row>
      </Container>
    </div>
  );
};

export default FetchApi;
