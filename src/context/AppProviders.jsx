import { ThemeProvider } from "./ThemeContext";
import { ValueProvider } from "./ValueContext";

export const AppProviders = ({ children }) => {
  return (
    <ValueProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </ValueProvider>
  );
};
