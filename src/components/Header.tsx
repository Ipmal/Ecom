'use client';
import { FiSearch, FiUser, FiHeart, FiRefreshCw, FiShoppingCart, FiChevronDown } from 'react-icons/fi';
import { HiOutlineMenuAlt2 } from 'react-icons/hi';

export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <a href="/" className="logo">Journal</a>
        <nav className="main-nav">
          <a href="#" className="nav-item"><HiOutlineMenuAlt2 style={{ fontSize: 18 }} /> Menu</a>
          <a href="#" className="nav-item">
            Catalog <FiChevronDown size={14} />
            <span className="nav-badge new">New</span>
          </a>
          <a href="#" className="nav-item">Fullwidth <FiChevronDown size={14} /></a>
          <a href="#" className="nav-item">Dropdown <FiChevronDown size={14} /></a>
          <a href="#" className="nav-item">Demos <FiChevronDown size={14} /></a>
          <a href="#" className="nav-item">
            SALE <FiChevronDown size={14} />
            <span className="nav-badge sale">-75%</span>
          </a>
        </nav>
        <div className="search-bar">
          <select><option>All</option></select>
          <input type="text" placeholder="Search entire store..." />
          <button className="search-btn"><FiSearch /></button>
        </div>
        <div className="header-icons">
          <a href="#" className="header-icon"><FiUser /></a>
          <a href="#" className="header-icon"><FiHeart /></a>
          <a href="#" className="header-icon"><FiRefreshCw /></a>
          <a href="#" className="header-icon"><FiShoppingCart /></a>
        </div>
      </div>
    </header>
  );
}
