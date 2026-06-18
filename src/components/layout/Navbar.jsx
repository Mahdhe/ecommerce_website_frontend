import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiSearch, FiShoppingBag, FiUser, FiMenu, FiX } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';

export default function Navbar() {
  const { itemCount, setIsCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const navLinks = [
    { to: '/collections', label: 'Collections' },
    { to: '/collections?cat=jewelry', label: 'High Jewelry' },
    { to: '/collections?cat=watches', label: 'Timepieces' },
    { to: '/about', label: 'Heritage' },
  ];

  return (
    <nav style={{
      position: 'fixed', top: 0, width: '100%', zIndex: 1000,
      background: scrolled ? 'rgba(10,10,10,0.97)' : 'transparent',
      borderBottom: scrolled ? '1px solid #2a2a2a' : 'none',
      transition: 'all 0.3s ease', padding: '0 2rem',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: '70px',
    }}>
      <Link to="/" style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', letterSpacing: '0.15em', color: 'var(--color-gold)' }}>
        LUXURIANCE
      </Link>

      {/* Desktop Nav */}
      <div style={{ display: 'flex', gap: '2.5rem', listStyle: 'none' }}>
        {navLinks.map(({ to, label }) => (
          <NavLink key={to} to={to} style={({ isActive }) => ({
            fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase',
            color: isActive ? 'var(--color-gold)' : 'var(--color-text-primary)',
            borderBottom: isActive ? '1px solid var(--color-gold)' : 'none',
            paddingBottom: '2px', transition: 'color 0.2s',
          })}>
            {label}
          </NavLink>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
        <FiSearch size={18} style={{ cursor: 'pointer', color: 'var(--color-text-muted)' }} />
        <button onClick={() => setIsCartOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative', color: 'var(--color-text-primary)' }}>
          <FiShoppingBag size={18} />
          {itemCount > 0 && (
            <span style={{
              position: 'absolute', top: '-8px', right: '-8px',
              background: 'var(--color-gold)', color: '#000', borderRadius: '50%',
              width: '16px', height: '16px', fontSize: '10px', fontWeight: 600,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{itemCount}</span>
          )}
        </button>
        <FiUser size={18} style={{ cursor: 'pointer', color: 'var(--color-text-muted)' }} />
      </div>
    </nav>
  );
}