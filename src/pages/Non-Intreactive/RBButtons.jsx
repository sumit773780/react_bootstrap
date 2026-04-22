import { useState } from "react";
import { Button } from "react-bootstrap";
import { Pen } from "react-bootstrap-icons";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import ToggleButton from "react-bootstrap/ToggleButton";

function RBBButtons() {
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [isStrike, setIsStrike] = useState(false);

  return (
    <div className="container mt-4">
      <div className='mb-3 gx-3'>
        <h2>Button Styles</h2>
        <Button className="me-3">Normal Button</Button>
        <Button className="me-3"><Pen/>Edit Record</Button>
        <Button className="me-3" variant="outline-primary">Outline Button</Button>
        <Button className="me-3" disabled>Disabled Button</Button>
      </div>
      <div className="mt-2 mb-2">
        <h2>Button Types</h2>
        <Button className="me-3" href="#">Link</Button> 
        <Button className="me-3" type="submit">Button</Button>
        <Button className="me-3" as="input" type="button" value="Input" />
        <Button className="me-3" as="input" type="submit" value="Submit" />
        <Button className="me-3" as="input" type="reset" value="Reset" />
      </div>


      <h4>Toggle Buttons</h4>

      <ButtonGroup className="mb-3">

        <ToggleButton
          id="bold-toggle"
          type="checkbox"
          variant={isBold ? "primary" : "outline-primary"}
          checked={isBold}
          value="1"
          onChange={() => {
            console.log("Clicked");
            setIsBold(prev => !prev)
          }}
        >
          <b>B</b>
        </ToggleButton>

        <ToggleButton
          id="italic-toggle"

          type="checkbox"
          variant={isItalic ? "primary" : "outline-primary"}
          checked={isItalic}
          value="2"
          onChange={() => setIsItalic(prev => !prev)}
        >
          <i>I</i>
        </ToggleButton>

        <ToggleButton
          type="checkbox"
          id="underline-toggle"

          variant={isUnderline ? "primary" : "outline-primary"}
          checked={isUnderline}
          value="3"
          onChange={() => setIsUnderline(prev => !prev)}
        >
          U
        </ToggleButton>

        <ToggleButton
          id="strike-toggle"
          type="checkbox"
          variant={isStrike ? "primary" : "outline-primary"}
          checked={isStrike}
          value="4"
          onChange={() => setIsStrike(prev => !prev)}
        >
          S
        </ToggleButton>

      </ButtonGroup>

      <div className="border p-3">
        <h5
          style={{
            fontWeight: isBold ? "bold" : "normal",
            fontStyle: isItalic ? "italic" : "normal",
            textDecoration: [
              isUnderline && "underline",
              isStrike && "line-through",
            ]
              .filter(Boolean)
              .join(" ") || undefined,
          }}
        >
          
          <p>This content will change style</p>
        </h5>
      </div>
    </div>
  );
}

export default RBBButtons;
