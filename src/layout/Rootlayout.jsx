import { useEffect, useState } from 'react';
import { Accordion, Badge, Button, Col, Container, Image, Offcanvas, Row } from 'react-bootstrap';
import { ArrowRight, BrightnessHighFill, MoonFill } from 'react-bootstrap-icons';
import { MdOutlineEmail, MdPhoneAndroid } from 'react-icons/md';
import { TbWorld } from 'react-icons/tb';
import { Link, NavLink, Outlet } from 'react-router-dom';

const Rootlayout = () => {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    const [darkMode, setDarkMode] = useState(false);
    useEffect(() => {
        const htmlElement = document.querySelector("html");
        htmlElement.setAttribute("data-bs-theme", darkMode ? "dark" : "light");
    }, [darkMode]);

    return (
        <Container fluid>
            <Row className='d-flex align-items-center justify-content-between bg-primary pt-2 pb-2'>
                <Col md={3}>
                    <h1 className='rounded-5 ps-4 item-center pt-3 pb-2 text-white fs-2 bg-black'><Image className='pb-1 pe-1' src='https://react-bootstrap.netlify.app/img/logo.svg' height={45} />React BootStrap</h1>
                </Col>
                <Col md={3}>
                    <button className='btn text-white btn-outline-dark rounded ps-4 pe-4  me-3 fs-5 fw-medium'>About Me</button>
                    <button className='btn text-white btn-outline-dark rounded ps-4 pe-4  fs-5 fw-medium' onClick={handleShow}>Contact Us</button>
                </Col>
                <Col md={2}>
                    <Button variant='outline-dark'>Logout</Button>
                    <Button><Badge>Count</Badge></Button>
                </Col>
                <Col md={3} className='d-flex justify-content-end '>
                    <Badge onClick={() => setDarkMode(!darkMode)} className=
                        "rounded-5 p-2"
                        bg={darkMode ? "light" : "dark"} role=
                        "button">
                        {darkMode ? <BrightnessHighFill size={20} className='text-warning' /> : <MoonFill size={20} />}
                    </Badge>
                </Col>
            </Row>
            <Row>
                <Col md={3} className='card shadow-lg'>
                    <Button className='mt-3 p-3 fs-3 shadow-lg'>React BootStrap</Button>
                    <Accordion className='card shadow-lg mt-3 mb-5'>
                        <Accordion.Item eventKey="0">
                            <Accordion.Header>Non Interactive Component</Accordion.Header>
                            <Accordion.Body>
                                <ul className='list-unstyled'>
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><NavLink className="text-decoration-none fs-5 fw-medium ps-2" to="/home">Home</NavLink></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/badges">Badges</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/breadcrumbs">Breadcrumbs</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/buttongroup">ButtonGroup</Link> </li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/buttons">Buttons</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/cards">Cards</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/figures">Figures</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/images">Images</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/listgroup">ListGroup</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/pagination">Paginaton</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/progressbar">ProgressBar</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/spinner">Spinner</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/tables">Tables</Link></li>
                                </ul>
                            </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item eventKey="1">
                            <Accordion.Header>Interactive Component</Accordion.Header>
                            <Accordion.Body>
                                <ul className='list-unstyled'>
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><NavLink className="text-decoration-none fs-5 fw-medium ps-2" to="/accordion">Accordion</NavLink></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2' to="/carousel">Carousel</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2' to="/dropdown">Dropdowns</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2' to="/modal">Modal</Link> </li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2' to="/navbar">NavBarOffcanvas</Link> </li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2' to="/navtab">NavTabs</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2' to="/overlays">Overlays</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2' to="/forms">Forms</Link></li>
                                </ul>
                            </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item eventKey="2">
                            <Accordion.Header>Form </Accordion.Header>
                            <Accordion.Body>
                                <ul className='list-unstyled'>
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/form">RBForm</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/form-with-yup">RBFWithYup</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/form-with-reacthook">RBHForm</Link></li>
                                </ul>
                            </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item eventKey="3">
                            <Accordion.Header>Blogs </Accordion.Header>
                            <Accordion.Body>
                                <ul className='list-unstyled'>
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/blog">Blog</Link></li>
                                </ul>
                            </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item eventKey="4">
                            <Accordion.Header>Custom-Hooks</Accordion.Header>
                            <Accordion.Body>
                                <ul className='list-unstyled'>
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/custom-hook">UseState-Hook</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/custom-toggle">UseState-Toggle</Link></li><hr />
                                </ul>
                            </Accordion.Body>
                        </Accordion.Item>
                          <Accordion.Item eventKey="5">
                            <Accordion.Header>API</Accordion.Header>
                            <Accordion.Body>
                                <ul className='list-unstyled'>
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/fetch-api">Fetch API</Link></li><hr />
                                    <li className='d-flex align-item-center'><ArrowRight size={30} /><Link className='text-decoration-none fs-5 fw-medium ps-2 ' to="/custom-toggle">Axios</Link></li><hr />
                                </ul>
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </Col>
                <Col md={9} className='card shadow-sm p-4'>
                    <h2 className='fs-1 text-primary mb-5'>React BootStrap</h2>
                    <Outlet />
                </Col>
            </Row>
            <Offcanvas show={show} onHide={handleClose} placement='end'>
                <Row>
                    <Col lg={12}>
                        <Offcanvas.Header closeButton className=''>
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
        </Container >
    )
}

export default Rootlayout
