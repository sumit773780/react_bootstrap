import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";

function RBBButtonGroups() {
  const [alignment, setAlignment] = useState("start");

  return (
    <div className="container mt-4">
      <h4>Button Groups</h4>

      <ButtonGroup className="mb-3">
        <Button
          variant={alignment === "start" ? "primary" :"outline-danger"}
          onClick={() => setAlignment("start")}
        >
          Left
        </Button>

        <Button
          variant={alignment === "center" ? "primary" :"outline-danger"}
          onClick={() => setAlignment("center")}
        >
          Center
        </Button>

        <Button
          variant={alignment === "end" ? "primary" :"outline-danger"}
          onClick={() => setAlignment("end")}
        >
          Right
        </Button>
      </ButtonGroup>

      <div className={`border p-3 text-${alignment}`}>
        <p>
          Click the buttons above to align this text left, center, or right.
        </p>
      </div>
    </div>
  );
}

export default RBBButtonGroups;