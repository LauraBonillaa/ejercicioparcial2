import "./App.css";
import Addpage from "./pages/AddPage";
import Tasklist from "../src/pages/TaskList";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Detailpage from "./pages/DetailPage";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="" element={<Addpage />} />
          <Route path="/tasklist" element={<Tasklist />} />
          <Route path="/detailpage/:id" element={<Detailpage />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
