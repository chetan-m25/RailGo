import { BrowserRouter } from "react-router-dom";
import AppProvider from "./providers/AppProvider";
import AppRoutes from "../routes/AppRoutes";

const App = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
