import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Faculty from "./components/Faculty";
import Subject from "./components/Subject";
import Progress from "./components/Progress";
// import ProfilePage from "./components/Profile";

function App() {
  return (
    <Router>
      <Navbar />  {/* ✅ inside Router */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/subject" element={<Subject />} />
        <Route path="/progress" element={<Progress />} />
        {/* <Route path="/profile" element={<ProfilePage />} /> New Profile Route */}
      </Routes>
    </Router>
  );
}

export default App;
