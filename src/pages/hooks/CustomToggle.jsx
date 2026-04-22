import { Button } from "react-bootstrap";
import useToggle from "../../hooks/useToggle";

const CustomToggle = () => {
  const {  value, toggle } = useToggle();
  return (
    <div>
      <h1>Toggle</h1>
      <p>{value ? "open" : "close"}</p>
      <Button onClick={toggle}>Toggle</Button>
    </div>
  );
};

export default CustomToggle;
