import LevincePage from './Page/LevincePage';
import { ThemeProvider } from "next-themes";
function App() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <LevincePage />
    </ThemeProvider>
  );
}

export default App;

