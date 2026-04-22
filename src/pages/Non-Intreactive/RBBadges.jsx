import { Badge, Col, Container, Row, Table } from 'react-bootstrap'
import { FaPenNib, FaShoppingCart } from 'react-icons/fa'
import { IoIosCall } from 'react-icons/io'

const RBBadges = () => {
  return (
    <Container>
      <Row>
        <Col lg={8}>
          <h2>Badges</h2>
          <hr />
          <div>
            <h1>
              Example heading <Badge bg="secondary">New</Badge>
            </h1>
            <h2>
              Example heading <Badge bg="secondary">New</Badge>
            </h2>
            <h3>
              Example heading <Badge bg="secondary">New</Badge>
            </h3>
            <h4>
              Example heading <Badge bg="secondary">New</Badge>
            </h4>
            <h5>
              Example heading <Badge bg="secondary">New</Badge>
            </h5>
            <h6>
              Example heading <Badge bg="secondary">New</Badge>
            </h6>
          </div>
        </Col>
      </Row>
      <Row className='mt-5'>
        <h3>Table with Badges</h3>
        <Table bordered  hover>
          <thead>
            <tr>
              <th className="text-secondary">Employee</th>
              <th className="text-secondary">Department</th>
              <th className="text-secondary">Salary</th>
              <th className="text-secondary">Hire Date</th>
              <th className="text-secondary">Payment Status</th>
              <th className="text-secondary">Employment Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Joseph Oden</td>
              <td><FaShoppingCart className="text-secondary" size={20} />Sales</td>
              <td>$64,000</td>
              <td>Aug 3, 2024</td>
              <td>
                <Badge bg="primary" className=" bg-opacity-10" text="primary">Pending</Badge>
              </td>
              <td>
                Full-Time
              </td>
            </tr>

            <tr>
              <td>Carol Brown</td>
              <td><IoIosCall size={20} className="text-secondary" />Support</td>
              <td>$82,000</td>
              <td>Aug 6, 2024</td>
              <td>
                <Badge bg="warning" text="warning" className="bg-opacity-10">NEGOTIATING</Badge>
              </td>
              <td>
                Part-Time
              </td>
            </tr>

            <tr>
              <td>Peggy Castello</td>
              <td><FaPenNib className="text-secondary" size={20} />Design</td>
              <td>$120,000</td>
              <td>Aug 13, 2024</td>
              <td>
                <Badge bg="danger" text="danger" className="bg-opacity-10">Failed</Badge>
              </td>
              <td>
                Full-Time
              </td>
            </tr>
            <tr>
              <td>Katherine Grey</td>
              <td><FaShoppingCart className="text-secondary" size={20} />Design</td>
              <td>$75,000</td>
              <td>Aug 19, 2024</td>
              <td>
                <Badge bg="success" text="success" className="bg-opacity-10">PAID</Badge>
              </td>
              <td>
                Full-Time
              </td>
            </tr>
            <tr>
              <td>Sandra Palace</td>
              <td><FaPenNib className="text-secondary" size={20} />Design</td>
              <td>$54,000</td>
              <td>Aug 22, 2024</td>
              <td>
                <Badge bg="primary" text="primary" className="bg-opacity-10">PENDING</Badge>
              </td>
              <td>
                Contractor
              </td>
            </tr>
            <tr>
              <td>Nelson Metz</td>
              <td><FaShoppingCart className="text-secondary" size={20} />Sales</td>
              <td>$28,000</td>
              <td>Aug 27, 2024</td>
              <td>
                <Badge bg="danger" text="danger" className="bg-opacity-10">OVERDUE</Badge>
              </td>
              <td>
                Part-Time
              </td>
            </tr>
            <tr>
              <td>Roger Ryder</td>
              <td><FaShoppingCart size={20} className="text-secondary" />Sales</td>
              <td>$93,000</td>
              <td>Aug 31, 2024</td>
              <td>
                <Badge bg="success" text="success" className="bg-opacity-10">PAID</Badge>
              </td>
              <td>
                Contractor
              </td>
            </tr>
            <tr>
              <td>Evan Walter</td>
              <td><IoIosCall size={20} className="text-secondary" />Support</td>
              <td>$55,000</td>
              <td>Sep 5, 2024</td>
              <td>
                <Badge bg="warning" text="warning" className="bg-opacity-10">NEGOTIATING</Badge>
              </td>
              <td>
                Full-Time
              </td>
            </tr>
            <tr>
              <td>Julien Saint</td>
              <td><FaPenNib className="text-secondary" size={20} />Design</td>
              <td>$87,000</td>
              <td>Sep 11, 2024</td>
              <td>
                <Badge bg="info" text="info" className="bg-opacity-10">OVERDUE</Badge>
              </td>
              <td>
                Full-Time
              </td>
            </tr>
          </tbody>
        </Table>
      </Row>
    </Container>
  )
}

export default RBBadges
