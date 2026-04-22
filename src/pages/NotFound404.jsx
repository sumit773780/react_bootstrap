import React, { useState } from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { NavLink } from "react-router-dom";

const NotFound404 = () => {
    return (
        <div className="custom-bg bg-dark">
            <div className="d-flex align-items-center justify-content-center min-vh-100 px-2">
                <div className="text-center">
                    <video height={400} autoPlay loop muted playsInline className="m-0 p-0 position-relative">
                        <source src="/bacgground-vedio.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                    <div className="position-absolute top-50 start-50 translate-middle">
                        <h1 className="text-danger display-1 fw-bold ">404</h1>
                        <p className="text-danger fs-2 fw-medium mt-4">Oops! Page not found</p>
                    </div>
                    <p className="mt-4 text-white">The page you're looking for doesn't exist or has been moved.</p>
                    <NavLink to="/" className="btn btn-light fw-semibold rounded-pill  custom-btn ">
                        Go Home
                    </NavLink>
                </div>
            </div>
        </div >
    );
};

export default NotFound404;
