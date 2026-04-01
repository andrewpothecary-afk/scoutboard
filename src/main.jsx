import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";
import Home from "./pages/Home";
import Control from "./pages/Control";
import Display from "./pages/Display";
import Buzz from "./pages/Buzz";
import Help from "./pages/Help";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/help" element={<Help />} />

      <Route path="/control" element={<Control />} />
      <Route path="/display" element={<Display />} />
      <Route path="/buzz" element={<Buzz />} />

      <Route path="*" element={<Home />} />
    </Routes>
  </BrowserRouter>,
);
