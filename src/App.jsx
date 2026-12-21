import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { Home, Userpage } from "./index";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/userpage" element={<Userpage />}/>
      </Routes>
    </Router>
  )
}