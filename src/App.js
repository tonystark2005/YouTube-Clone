import React from "react";
import { HomePage, UI } from "./components";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
function App() {
  return (
    <Router basename={process.env.PUBLIC_URL}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ui" element={<UI />} />
      </Routes>
    </Router>
  );
}

export default App;
