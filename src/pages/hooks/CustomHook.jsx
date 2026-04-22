import { Button } from "react-bootstrap";
import useCounter from "../../hooks/useCounter";

const CustomHook = () => {
  const { count, incerament, decrement, reset } = useCounter(0);
  return (
    <div>
      Counter : {count}
      <Button onClick={incerament}>Increment</Button>
      {"  "}
      <Button onClick={decrement}>Decrement</Button>
      <br />
      <Button onClick={reset}>Reset</Button>
    </div>
  );
};

export default CustomHook;
