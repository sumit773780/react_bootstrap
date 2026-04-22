import { Col, Popover, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Tooltip from 'react-bootstrap/Tooltip';

const RBOverlays = () => {
  return (
    <Row>
      <h1 className='fw-bold mb-3'>OVERLAYS</h1>
      <Row className='mb-5'>
        <Col lg={10} className='d-flex justify-content-evenly'>
          {['top', 'right', 'bottom', 'left'].map((placement) => (
            <OverlayTrigger
              trigger="click"
              key={placement}
              placement={placement}
              overlay={
                <Popover id={`popover-positioned-${placement}`}>
                  <Popover.Header as="h3">{`Popover ${placement}`}</Popover.Header>
                  <Popover.Body>
                    <strong>Holy guacamole!</strong> Check this info.
                  </Popover.Body>
                </Popover>
              }
            >
              <Button variant="outline-danger">Popover on {placement}</Button>
            </OverlayTrigger>
          ))}
        </Col>
      </Row>
      <hr />
      <Row className='pt-4'>
        <Col lg={10} className='d-flex justify-content-evenly'>
          {['top', 'right', 'bottom', 'left'].map((placement) => (
            <OverlayTrigger
              key={placement}
              placement={placement}
              overlay={
                <Tooltip id={`tooltip-${placement}`}>
                  Tooltip on <strong>{placement}</strong>.
                </Tooltip>
              }
            >
              <Button variant="secondary">Tooltip on {placement}</Button>
            </OverlayTrigger>
          ))}
        </Col>
      </Row >

    </Row>

  )
}

export default RBOverlays
