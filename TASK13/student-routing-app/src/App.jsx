import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

import Students from "./pages/Students";
import AllStudents from "./pages/AllStudents";
import AddStudent from "./pages/AddStudent";

import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          {/* Normal Routing */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />

          {/* Nested Routing */}
          <Route path="/students" element={<Students />}>
            <Route index element={<AllStudents />} />
            <Route path="all" element={<AllStudents />} />
            <Route path="add" element={<AddStudent />} />
          </Route>

          {/* Login */}
          <Route path="/login" element={<Login />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

export default App;