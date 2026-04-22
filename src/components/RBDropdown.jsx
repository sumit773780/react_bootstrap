import React, { useState } from "react";
import { NavDropdown } from "react-bootstrap";

const RBDropdown = ({ title,
    item1 = "Add Item 1",
    item2 = "Add Item 2",
    item3 = "Add Item 3",
    item4 = "Add Item 4" }) => {

    const [showDropdown, setShowDropdown] = useState(false);

    const handleShowDropdown = () => setShowDropdown(true)
    const handleHideDropdown = () => setShowDropdown(false);

    return (
        <NavDropdown
            title={title}
            show={showDropdown}
            onMouseOver={handleShowDropdown}
            onMouseOut={handleHideDropdown}
            id="navbarScrollingDropdown">
            <NavDropdown.Item href="#action3">{item1}</NavDropdown.Item>
            <NavDropdown.Item href="#action4">
                {item2}
            </NavDropdown.Item>
            <NavDropdown.Item href="#action5">
                {item3}
            </NavDropdown.Item>
            <NavDropdown.Divider />
            <NavDropdown.Item href="#action6">
                {item4}
            </NavDropdown.Item>
        </NavDropdown>
    );
};

export default RBDropdown;