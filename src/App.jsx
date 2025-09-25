import "./App.css";
import Child from "./components/Child";
import { ValueContext } from "./context/ValueContext.jsx";
import { ThemeContext } from "./context/ThemeContext.jsx";
import { useContext } from "react";

function App() {
  const message = "Hello There"; // prop
  const { theme, toggleTheme } = useContext(ThemeContext);

  const contextmessage = "Hello from context";
  return (
    <ValueContext.Provider value={contextmessage}>
      <div className={`card ${theme}`}>
        <h1>App</h1>
        <button onClick={toggleTheme}>Change theme</button>
        <Child />
      </div>
    </ValueContext.Provider>
  );
}

export default App;
