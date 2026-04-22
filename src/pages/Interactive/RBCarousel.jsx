import { useState } from "react";
import Carousel from "react-bootstrap/Carousel";
import { Container, Button } from "react-bootstrap";
import { ArrowLeft, ArrowRight } from "react-bootstrap-icons";


const slides = [
  {
    img: "https://wowslider.com/sliders/demo-44/data1/images/bridge.jpg",
    title: "First Slide",
    desc: "This is the first slide.",
  },
  {
    img: "https://wowslider.com/sliders/demo-18/data1/images/shanghai.jpg",
    title: "Second Slide",
    desc: "This is the second slide.",
  },
  {
    img: "https://wowslider.com/sliders/demo-18/data1/images/hongkong1081704.jpg",
    title: "Third Slide",
    desc: "This is the third slide.",
  },
];

const RBCarousel = () => {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <Container className="mt-2" >
      <h1 className="fw-bold mb-2">Carousal</h1>
      <div>
        <Carousel
          activeIndex={index}
          onSelect={handleSelect}
          indicators={false}
          controls={true}
        >
          {slides.map((slide, i) => (
            <Carousel.Item key={i}>
              <img
                className="w-100 rounded-4"
                src={slide.img}
                alt={slide.title}

              />
              <Carousel.Caption>
                <h5 className="fw-bold">{slide.title}</h5>
                <p>{slide.desc}</p>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
      <div className="d-flex justify-content-center align-items-center gap-2 mt-3">
        {slides.map((_, i) => (
          <span
            key={i}
            onClick={() => setIndex(i)}
            style={{
              width: "10px",
              height: "10px",
              borderRadius: "50%",
              backgroundColor: i === index ? "#0d6efd" : "#ced4da",
              display: "inline-block",
              cursor: "pointer",
              transition: "background-color 0.3s",
            }}
          />
        ))}
      </div>
      <div className="d-flex justify-content-center gap-3 mt-3">
        <Button variant="primary" onClick={handlePrev} className="px-4">
          <ArrowLeft size={16} className="me-1" /> Prev
        </Button>
        <Button variant="primary" onClick={handleNext} className="px-4">
          Next <ArrowRight size={16} className="ms-1" />
        </Button>
      </div>
    </Container>
  );
};

export default RBCarousel;