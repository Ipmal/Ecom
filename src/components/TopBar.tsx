'use client';
import { FaInstagram, FaPinterest, FaTiktok } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { MdPhone } from 'react-icons/md';

export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="container">
        <div className="top-bar-left">
          <span><FaInstagram /> 100K</span>
          <span><FaPinterest /> 40K</span>
          <span><FaTiktok /> 19K</span>
          <span><FaXTwitter /> 12K</span>
        </div>
        <div className="top-bar-center">
          <span>🇺🇸 English</span>
          <span>$ USD</span>
        </div>
        <div className="top-bar-right">
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MdPhone /> 1.800.555.8989</span>
          <a href="/contact">Contact</a>
          <a href="/order-info">Order Info</a>
          <a href="/faq">FAQ</a>
          <a href="/blog">Blog</a>
        </div>
      </div>
    </div>
  );
}
