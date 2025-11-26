import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
    return (
        <motion.nav
            className="glass"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                padding: '1.5rem 2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}
        >
            <div className="logo" style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 'bold' }}>
                <Link to="/">LUMINA</Link>
            </div>
            <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
                {['Home', 'Portfolio', 'About', 'Contact'].map((item) => (
                    <li key={item}>
                        <Link
                            to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                            style={{
                                fontSize: '0.9rem',
                                textTransform: 'uppercase',
                                letterSpacing: '1px',
                                opacity: 0.8
                            }}
                        >
                            {item}
                        </Link>
                    </li>
                ))}
            </ul>
        </motion.nav>
    );
};

export default Navbar;
