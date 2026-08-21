import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

import Students from "./pages/Students";
import AllStudents from "./pages/AllStudents";
import AddStudent from "./pages/AddStudent";
import StudentDetails from "./pages/StudentDetails";

import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>

          {/* Normal Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />

          {/* Students Parent Route */}
          <Route path="/students" element={<Students />}>

            {/* Nested Routes */}
            <Route index element={<AllStudents />} />
            <Route path="all" element={<AllStudents />} />
            <Route path="add" element={<AddStudent />} />
            <Route path="details" element={<StudentDetails />} />

          </Route>

          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />

        </Routes>
      </main>
    </>
  );
}

export default App;