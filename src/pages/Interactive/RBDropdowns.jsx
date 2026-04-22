import React from 'react'
import { ButtonGroup, DropdownButton, Dropdown, Col, Row, Image, DropdownToggle } from 'react-bootstrap'
import { Bell, BoxArrowRight, Gear, Speedometer2 } from 'react-bootstrap-icons'
import { FaUser } from 'react-icons/fa'
import Ellipse from './../../assets/image/Ellipse12.svg'

const RBDropdowns = () => {
  return (
    <>
      <Row>
        <h1 className='fw-bold mb-4'>DROPDOWN</h1>
        <Col>
          <DropdownButton
            as={ButtonGroup}
            id="dropdown-primary"
            variant="primary"
            title={
              <span >
                <FaUser size={15} className='me-2' />
                Profile
              </span>
            }
          >
            <Dropdown.Item className='d-flex align-items-center' eventKey="1"><Speedometer2 className='me-2' />Dashboard</Dropdown.Item>
            <Dropdown.Item className='d-flex align-items-center' eventKey="2"><Bell className='me-2' />Notification</Dropdown.Item>
            <Dropdown.Item className='d-flex align-items-center' eventKey="3" ><Gear className='me-2' /> Setting</Dropdown.Item>
            <Dropdown.Item className='d-flex align-items-center' eventKey="4"><BoxArrowRight className='me-2' />Logout</Dropdown.Item>
          </DropdownButton>

        </Col>
        <Col>
          <DropdownButton
            as={ButtonGroup}
            id="dropdown-primary"
            variant="outline-primary"
            title={
              <span >
                <FaUser size={15} className='me-2' />
                Profile
              </span>
            }
          >
            <Dropdown.Item className='d-flex align-items-center' eventKey="1"><Speedometer2 className='me-2' />Dashboard</Dropdown.Item>
            <Dropdown.Item className='d-flex align-items-center' eventKey="2"><Bell className='me-2' />Notification</Dropdown.Item>
            <Dropdown.Item className='d-flex align-items-center' eventKey="3" ><Gear className='me-2' /> Setting</Dropdown.Item>
            <Dropdown.Item className='d-flex align-items-center' eventKey="4"><BoxArrowRight className='me-2' />Logout</Dropdown.Item>
          </DropdownButton>
        </Col>
      </Row>
      <Row>
        <Col>
          <Dropdown>
            <Dropdown.Toggle
              className='border-0'
              variant="none"
              id="avatar-dropdown"
              bsPrefix=' '
            ><Image src={Ellipse} />
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item eventKey="1" className='d-flex align-items-center'><Speedometer2 className='me-2' />Dashboard</Dropdown.Item>
              <Dropdown.Item eventKey="2" className='d-flex align-items-center'><Bell className='me-2' />Notification</Dropdown.Item>
              <Dropdown.Item eventKey="3" className='d-flex align-items-center' ><Gear className='me-2' /> Setting</Dropdown.Item>
              <Dropdown.Item eventKey="4" className='d-flex align-items-center'><BoxArrowRight className='me-2' />Logout</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </Col>
      </Row>
    </>
  )
}

export default RBDropdowns;
