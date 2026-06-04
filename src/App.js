import Navbar from "./components/Navbar";
import Shop from "./pages/Shop";
import Sustainability from './pages/Sustainability';
import About from './pages/About';
import Contact from "./pages/Contact"
import '@fortawesome/fontawesome-free/css/all.min.css';
import NotFound from "./pages/NotFound";
import Footer from './components/Footer'
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";


import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
function App() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path='/' element={<Shop />} />
        <Route path='/shop' element={<Shop />} />
        <Route path='/sustainability' element={<Sustainability />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;