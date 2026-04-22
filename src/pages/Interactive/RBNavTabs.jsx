import React from 'react'
import { Tab, Nav, Row, Col } from "react-bootstrap";
import { Calendar, ClockHistory, CurrencyRupee } from 'react-bootstrap-icons';

const projectDetails = [
    {
        icon: <Calendar size={15} className="text-primary me-2" />,
        label: "Start Date",
        value: "01 Jul, 2025",
    },
    {
        icon: <Calendar size={15} className="text-primary me-2" />,
        label: "End Date",
        value: "31 Dec, 2025",
    },
    {
        icon: <ClockHistory size={15} className="text-warning me-2" />,
        label: "Estimate Time",
        value: "5 Months",
    },
    {
        icon: <CurrencyRupee size={15} className="text-primary me-2" />,
        label: "Estimate Cost",
        value: "₹ 5,80,000",
    },
];

const RBNavTabs = () => {
    return (
        <Tab.Container  defaultActiveKey="overview">
            <Nav  variant="tabs" className="border-bottom">
                <Nav.Item >
                    <Nav.Link  eventKey="overview" className="border-0">
                        Overview
                    </Nav.Link>
                </Nav.Item>

                <Nav.Item>
                    <Nav.Link eventKey="scope" className="border-0">
                        Project Scope
                    </Nav.Link>
                </Nav.Item>

                <Nav.Item>
                    <Nav.Link eventKey="team" className="border-0">
                        Team Members
                    </Nav.Link>
                </Nav.Item>
                 <Nav.Item>
                    <Nav.Link eventKey="task" className="border-0">
                        Tasks
                    </Nav.Link>
                </Nav.Item>
                 <Nav.Item>
                    <Nav.Link eventKey="chat" className="border-0">
                        Chat
                    </Nav.Link>
                </Nav.Item>
            </Nav>

            <Tab.Content className="pt-3">
                <Tab.Pane eventKey="overview">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum dolore deleniti incidunt doloremque corrupti, architecto in? Aspernatur id cumque facere!
                    {projectDetails.map((item, i) => (
                        <Row
                            key={i}
                            className="align-items-center py-3 border-top"
                        >
                            <Col className="d-flex align-items-center fw-semibold text-dark">
                                {item.icon}
                                {item.label}
                            </Col>
                            <Col className="text-end text-secondary fw-medium">
                                {item.value}
                            </Col>
                        </Row>
                    ))}
                </Tab.Pane>

                <Tab.Pane eventKey="scope">
                    Scope Content
                </Tab.Pane>

                <Tab.Pane eventKey="team">
                    Team Content
                </Tab.Pane>
            </Tab.Content>
        </Tab.Container>
    )
}

export default RBNavTabs
