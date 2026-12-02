import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/home";
import Etudiants from "./pages/etudiant";
import DetailEtudiant from "./pages/detailetudiant";
import Contact from "./pages/contact";
import NotFound from "./pages/notfound";
import { StudentProvider } from "./context/studentprovider";

function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <Header />
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/etudiants" element={<Etudiants />} />
          <Route path="/etudiants/:id" element={<DetailEtudiant />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;