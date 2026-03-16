import MuiAutocomplete from "./components/autocomplete";
import Users from "./users/components/Users";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./theme";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <MuiAutocomplete />
          <Users />
        </ThemeProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;
