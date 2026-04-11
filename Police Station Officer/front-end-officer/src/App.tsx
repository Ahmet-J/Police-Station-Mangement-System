import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { ThemeProvider } from "./components/theme-provider"; // ← Ku dar line-kan

const App = () => {
  return (
    <ThemeProvider    // ← Ku duub ThemeProvider-ka
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <RouterProvider router={router} />
    </ThemeProvider>
  );
};

export default App;