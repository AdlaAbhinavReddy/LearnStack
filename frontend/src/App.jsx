import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Roadmap from "./pages/Roadmap.jsx";

function App() {
  return (
    <div className="page">
      <header className="app-header">
        <Link to="/" className="brand">
          Learn Stack
        </Link>
        <Link to="/" className="header-link">
          Home
        </Link>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/roadmap/:slug" element={<Roadmap />} />
      </Routes>
    </div>
  );
}

export default App;