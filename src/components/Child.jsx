import GrandChild from "./GrandChild";

export default function Child({ message }) {
  return (
    <div className="card">
      <h1>Child</h1>
      <GrandChild message={message} />
    </div>
  );
}
