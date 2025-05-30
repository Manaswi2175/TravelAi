import React from "react";
import { Routes, Route } from "react-router-dom";

// Pages
import Home from "./app/page";
import CreateTrip from "./create-trip";
import ViewTrip from "./view-trip/Trip";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create-trip" element={<CreateTrip />} />
      <Route path="/view-trip/:docId" element={<ViewTrip />} />
    </Routes>
  );
};

export default App;
