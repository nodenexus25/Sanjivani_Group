
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Sectors from './pages/Sectors';
import CSR from './pages/CSR';
import Media from './pages/Media';
import Contact from './pages/Contact';
import DigitalInitiatives from './pages/DigitalInitiatives';
import Career from './pages/Career';
import Blogs from './pages/Blogs';

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="sectors" element={<Sectors />} />
          <Route path="csr" element={<CSR />} />
          <Route path="media" element={<Media />} />
          <Route path="contact" element={<Contact />} />
          <Route path="digital-initiatives" element={<DigitalInitiatives />} />
          <Route path="career" element={<Career />} />
          <Route path="blogs" element={<Blogs />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default App;
