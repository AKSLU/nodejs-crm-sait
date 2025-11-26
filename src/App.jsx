import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import Employees from "./components/Employees";
import Reports from "./components/Reports";
import NewReport from "./components/NewReport";
import "./App.css";

function App() {
  return (
    <Router>
      <Header />
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/new-report" element={<NewReport />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
