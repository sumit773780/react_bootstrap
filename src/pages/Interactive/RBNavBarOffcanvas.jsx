import { useState } from 'react'
import { Button, Col, Container, Modal, Nav, Navbar, NavDropdown, Offcanvas, Row } from 'react-bootstrap';
import { MdOutlineEmail, MdPhoneAndroid } from 'react-icons/md';
import { TbWorld } from 'react-icons/tb';
// import './../../assets/css/rbnavbar.css';
import RBDropdown from '../../components/RBDropdown';
import RBModal from '../Interactive/RBModal';
import RBDropdowns from './RBDropdowns';

const RBNavBarOffcanvas = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <Row>
      <Col>
        <h1 className='fw-bold mb-3'>NAVBAR & OFFCANVAS</h1>
        <Navbar expand="lg" className="bg-body-tertiary">
          <Container fluid>
            <Navbar.Brand href="#" className='fw-bold bg-dark p-2 text-white'>RB</Navbar.Brand>
            <Navbar.Toggle aria-controls="navbarScroll" />
            <Navbar.Collapse id="navbarScroll">
              <Nav
                className="me-auto my-2 my-lg-0"
                style={{ maxHeight: '100px' }}
                navbarScroll
              >
                <Nav.Link href="#action1">Home</Nav.Link>
                <Nav.Link href="#action">Service</Nav.Link>
                <RBDropdown title={"Company"}
                  item1='About us'
                  item2='Our Team'
                  item3='Infrastructure'
                  item4='Testimonials' />
                <RBDropdown title={"Product"}
                  item1='Non-Interactive'
                  item2='Interactive'
                  item3={<RBDropdowns/>}
                  item4='Form' />
              </Nav>
              <Button className='pe-3 ps-3 me-3'>Log in</Button>
              <Button className='pe-3 ps-3 me-3 ' variant='outline-primary'>Sign up</Button>
              <Button className='pe-3 ps-3 me-2 ' variant='secondary' onClick={handleShow}>Contact</Button>
            </Navbar.Collapse>
          </Container>
          <Offcanvas show={show} onHide={handleClose} placement='end'>
            <Row>
              <Col lg={12}>
                <Offcanvas.Header closeButton>
                  <Offcanvas.Title>Contact Us</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                  <p className='fs-3 fw-bold'>We are Here To help you!</p>
                  <hr />
                  <h2>Indixpert</h2>
                  <h3 className='text-secondary'><TbWorld />Our Office:</h3>
                  <p>1: Hyderabad, Telegana, India</p>
                  <p>1: Gurugram, Haryana, India</p>
                  <h3 className='text-secondary'><MdOutlineEmail />Email</h3>
                  <p>contact@indixpert.com</p>
                  <h3 className='text-secondary'><MdPhoneAndroid />Phone</h3>
                  <p>(+91)7788992897</p>
                  <button className='btn btn-outline-secondary rounded ps-2 pe-2 mt-2 me-3 fs-6 fw-medium ms-3' onClick={handleClose}>Band Kar de !</button>
                </Offcanvas.Body>
              </Col>
            </Row>
          </Offcanvas>
        </Navbar>
      </Col>
    </Row>
  )
}

export default RBNavBarOffcanvas
