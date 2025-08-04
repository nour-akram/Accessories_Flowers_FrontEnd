import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "./App.css";
import ClientRoutes from "./routes/ClientRoutes";
import useLanguageDirection from "./hooks/useLanguageDirection";



function App() {
   useLanguageDirection();
  return (
    <>
      <Toaster  />
      <Router>
        <Routes>
          <Route path="/*" element={<ClientRoutes />} />
          
        </Routes>
      </Router>
    </>
  );
}

export default App;
