import { useContext } from "react";
import { ValueContext } from "../context/ValueContext.jsx";

export default function GreatGrandChild({ message }) {
  const contextMessage = useContext(ValueContext);

  return (
    <div className="card">
      <h1>GreatGrandChild</h1>
      <h3>{message}</h3>
      <h3>{contextMessage}</h3>
    </div>
  );
}
