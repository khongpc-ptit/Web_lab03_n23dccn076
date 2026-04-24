// src/App.jsx
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Navbar from './components/Navbar';

function App() {
  return (
    <BrowserRouter>
      <div className="ecommerce-page">
        {/* Navbar nằm ngoài Routes để luôn hiển thị ở mọi trang */}
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
        </Routes>

        <footer className="footer">
          <div className="footer-content">
            <p>© 2024 Tech-Mart E-commerce. Designed by Your Name</p>
            <div className="socials">
              <span>Facebook</span> | <span>Instagram</span> | <span>Zalo</span>
            </div>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;