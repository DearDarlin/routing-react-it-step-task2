import React from "react";
import { Route, Routes, NavLink} from "react-router-dom";
import { Home } from "./components/Home";
import { Information } from "./components/Information";
import { Works } from "./components/Works";
import { Details } from "./components/Details";
import { Globe } from "./components/Globus";

function App() {
  return (
    <div>
      <h1>Вільям Шекспір</h1>

      <nav style={{ marginBottom: "20px" }}>
        <NavLink to="/" style={{ margin: "0 10px" }}>Головна</NavLink>
        <NavLink to="/info" style={{ margin: "0 10px" }}>Про Шекспіра</NavLink>
        <NavLink to="/works" style={{ margin: "0 10px" }}>Відомі твори</NavLink>
        <NavLink to="/globe" style={{ margin: "0 10px" }}>Театр Глобус</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/info" element={<Information />} />
        <Route path="/works" element={<Works />} />
        <Route path="/globe" element={<Globe />} />
        <Route path="/work/:id" element={<Details />} />
      </Routes>
    </div>
  );
}

export default App;
