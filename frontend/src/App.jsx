import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Roadmap from "./pages/Roadmap.jsx";
import "./App.css";

function App() {
  return (
    <div>
      <nav className="navbar mb-4">
        <div className="container">
          <Link to="/" className="navbar-brand">
            Learn Stack
          </Link>
        </div>
      </nav>

      <hr/>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/roadmap/:slug" element={<Roadmap />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;