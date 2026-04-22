import { useContext } from 'react';
import { Accordion, AccordionContext, Card, useAccordionButton } from 'react-bootstrap';
import { DashCircle, PlusCircle } from 'react-bootstrap-icons';

const PINK = 'rgba(255, 192, 203, 0.6)';
const BLUE = 'rgba(0, 0, 255, 0.6)';

function ContextAwareToggle({ children, eventKey, callback }) {
  const { activeEventKey } = useContext(AccordionContext);

  const decoratedOnClick = useAccordionButton(
    eventKey,
    () => callback && callback(eventKey),
  );

  const isCurrentEventKey = activeEventKey === eventKey;

  return (
    <div
      role='button'
      className={`fs-3 fw-bold d-flex justify-content-between border-bottom ${isCurrentEventKey ? "text-primary" : "text-black"}`}
      onClick={decoratedOnClick}
    >
      {children}
      {isCurrentEventKey ? <DashCircle /> : <PlusCircle />}
    </div>
  );
}

function RBAccordion() {
  return (
    <Accordion defaultActiveKey="0">
      <h1 className='fw-bold mb-3'>ACCORDION </h1>
      <div>
        <Card.Header>
          <ContextAwareToggle eventKey="0" >Full Stack Developer kya hota hai?</ContextAwareToggle>
        </Card.Header>
        <Accordion.Collapse eventKey="0">
          <Card.Body>Full Stack Developer wo professional hota hai jo frontend (user interface) aur backend (server, database) dono par kaam karta hai. Matlab website ya web application ka complete development ek hi developer handle karta hai.</Card.Body>
        </Accordion.Collapse>
      </div>
      <div>
        <Card.Header>
          <ContextAwareToggle eventKey="1">Aap kaun-kaun si technologies use karte hain?</ContextAwareToggle>
        </Card.Header>
        <Accordion.Collapse eventKey="1">
          <Card.Body>Main modern aur industry-standard technologies par kaam karta hoon, jaise:
            
            <ul>
              <li>Frontend: HTML, CSS, JavaScript, React.js, Next.js</li>
              <li>  Backend: Node.js, Express.js</li>
              <li> Database: MongoDB, MySQL</li>
              <li>Other Tools: Git, GitHub, REST APIs, Firebase</li>
            </ul>
            Project ki requirement ke hisaab se tech stack choose kiya jata hai.</Card.Body>
        </Accordion.Collapse>
      </div>
      <div>
        <Card.Header>
          <ContextAwareToggle eventKey="2">Kya aap custom website develop karte hain?</ContextAwareToggle>
        </Card.Header>
        <Accordion.Collapse eventKey="2">
          <Card.Body>Ji haan, main fully custom website aur web applications develop karta hoon jo aapke business goals aur brand identity ke according design ki jaati hain.</Card.Body>
        </Accordion.Collapse>
      </div>
      <div>
        <Card.Header>
          <ContextAwareToggle eventKey="3">Website banane mein kitna time lagta hai?</ContextAwareToggle>
        </Card.Header>
        <Accordion.Collapse eventKey="3">
          <Card.Body>Project ki complexity par depend karta hai:

            <ul>
              <li> Basic Website: 5–7 din</li>
              <li>Business Website: 7–14 din</li>
              <li>Custom Web App: 2–4 weeks</li>
            </ul>
            Exact timeline requirement discussion ke baad confirm hoti hai.</Card.Body>
        </Accordion.Collapse>
      </div>
    </Accordion>
  );
}

export default RBAccordion;