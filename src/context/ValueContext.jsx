import { createContext } from "react";

export const ValueContext = createContext();

export const ValueProvider = ({ children }) => {
  const contextmessage = "Hello from context";

  return (
    <ValueContext.Provider value={contextmessage}>
      {children}
    </ValueContext.Provider>
  );
};
