import GreatGrandChild from "./GreatGrandChild";

export default function GrandChild({ message }) {
  return (
    <div className="card">
      <h1>GrandChild</h1>
      <GreatGrandChild message={message} />
    </div>
  );
}
