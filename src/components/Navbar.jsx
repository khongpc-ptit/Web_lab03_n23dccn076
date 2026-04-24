// src/components/Navbar.jsx
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">TECH-MART</div>
      <div className="search-bar">
        <input type="text" placeholder="Tìm kiếm sản phẩm..." />
      </div>
      <ul className="nav-links">
        <li><Link to="/">Trang chủ</Link></li>
        <li><Link to="/about-us">Giới thiệu</Link></li>
        <li>Giỏ hàng (0)</li>
        <li>Đăng nhập</li>
      </ul>
    </nav>
  );
};

export default Navbar;